import {
  type AfterViewInit,
  Component,
  DOCUMENT,
  type ElementRef,
  inject,
  type OnDestroy,
  signal,
  viewChild,
} from '@angular/core';

import { SITE } from '../core/site';
import { CONTACT_DELIVERY } from './contact-delivery';
import { type HCaptchaApi, loadHCaptcha } from './hcaptcha';

/**
 * The hCaptcha checkbox for the contact form.
 *
 * The token is exposed as a signal and is deliberately **not** required by the
 * form. A captcha script an extension, an offline device or a privacy tool
 * blocks must not leave a visitor with a form that can never send, so the
 * widget reports its state and the form decides what to do with it. When
 * Web3Forms does insist on the token, the endpoint refuses the submission and
 * the form turns that into "tick the box and send again" — a far better
 * outcome than a silent dead end.
 *
 * The widget is rendered explicitly against Web3Forms' public site key rather
 * than through their zero-config client script: the explicit API reports a
 * failed load, and `reset`/`remove` are available to the form between attempts.
 */
@Component({
  selector: 'dw-hcaptcha',
  host: {
    'data-captcha-host': '',
    /* Lets the audit (and anything else watching) tell "the widget is mounted"
       apart from "the third-party script has not arrived yet". */
    '[attr.data-captcha-ready]': 'ready()',
  },
  template: `
    <div #host></div>
    @if (failed()) {
      <p class="field__hint">
        The spam check could not load. You can still send the form — if it is refused, email
        <a [href]="'mailto:' + contactEmail">{{ contactEmail }}</a> directly.
      </p>
    }
  `,
})
export class HCaptchaWidget implements AfterViewInit, OnDestroy {
  /** Token for the currently solved challenge, or `null`. */
  readonly token = signal<string | null>(null);

  /** True once hCaptcha has rendered into this element. */
  readonly ready = signal(false);

  protected readonly failed = signal(false);
  protected readonly contactEmail = SITE.contactEmail;

  private readonly document = inject(DOCUMENT);
  private readonly host = viewChild<ElementRef<HTMLDivElement>>('host');
  private api: HCaptchaApi | null = null;
  private widgetId: string | null = null;
  private destroyed = false;

  ngAfterViewInit(): void {
    void this.mount();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.api && this.widgetId !== null) {
      this.api.remove(this.widgetId);
      this.widgetId = null;
    }
  }

  /** Clears the challenge so a spent token is never submitted twice. */
  reset(): void {
    this.token.set(null);
    if (this.api && this.widgetId !== null) {
      this.api.reset(this.widgetId);
    }
  }

  private async mount(): Promise<void> {
    const host: HTMLDivElement | undefined = this.host()?.nativeElement;
    if (!host) return;

    try {
      const api: HCaptchaApi = await loadHCaptcha();
      // The visitor may have left the page while the script was downloading.
      if (this.destroyed) return;

      this.api = api;
      this.widgetId = api.render(host, {
        sitekey: CONTACT_DELIVERY.captchaSiteKey,
        theme: this.theme(),
        size: this.size(),
        callback: (token: string): void => this.token.set(token),
        'expired-callback': (): void => this.token.set(null),
        'error-callback': (): void => this.token.set(null),
      });
      this.ready.set(true);
    } catch {
      this.failed.set(true);
    }
  }

  /** Follows the theme the page had already applied before this script ran. */
  private theme(): 'light' | 'dark' {
    return this.document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  /** Normal does not fit a 320px phone once the form's padding is taken out. */
  private size(): 'normal' | 'compact' {
    const view = this.document.defaultView;
    return view?.matchMedia('(min-width: 420px)').matches ? 'normal' : 'compact';
  }
}
