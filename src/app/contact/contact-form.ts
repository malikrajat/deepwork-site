import { afterNextRender, Component, DOCUMENT, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CONTACT_URL, SITE } from '../core/site';
import type { ContactMessage } from './contact.service';
import { ContactService } from './contact.service';

type StatusKind = '' | 'ok' | 'error';

interface Status {
  text: string;
  kind: StatusKind;
}

/** The shape hCaptcha adds to `window` once Web3Forms' client script has loaded. */
interface HCaptchaWindow extends Window {
  hcaptcha?: {
    reset?: () => void;
    getResponse?: () => string;
  };
}

/**
 * The contact form, as one Angular component.
 *
 * It is mounted into the static `/contact/` document, on the element the form
 * occupies, and replaces it only after this component has loaded — so a visitor
 * with JavaScript off still has the form's `mailto:` fallback, and a visitor
 * whose bundle fails keeps it too. The rest of the page — the masthead, the
 * three routes, the footer — stays the static document it is, and keeps this
 * page free of the product page's bundle and advertising.
 *
 * The document's own script, `public/legal/legal.js`, still owns the theme
 * toggle and the copy button outside the form; this component owns everything
 * from the first field to the delivery note.
 */
@Component({
  selector: '[data-contact-root]',
  imports: [ReactiveFormsModule],
  providers: [ContactService],
  templateUrl: './contact-form.html',
})
export class ContactForm {
  private readonly document = inject(DOCUMENT);
  private readonly formBuilder = inject(FormBuilder);
  private readonly delivery = inject(ContactService);

  readonly contactUrl = CONTACT_URL;
  readonly contactEmail = SITE.contactEmail;

  /* What the delivery configuration says the form will actually do. */
  readonly wired = this.delivery.configured;
  readonly provider = this.delivery.provider;
  readonly captchaRequired = this.delivery.captcha;

  readonly status = signal<Status>({ text: '', kind: '' });
  readonly busy = signal(false);
  /* The captcha host stays hidden until the widget exists, so a visitor with
     JavaScript off is not shown an empty box with nothing to click. */
  readonly captchaReady = signal(false);

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    /* Kept under the name `subject` because that is the field the page posts
       and the `mailto:` fallback opens with; the value is the topic. */
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.maxLength(6000)]],
    botcheck: [''],
  });

  constructor() {
    /* The captcha needs a third-party script, and a server render must not try
       to load one. `afterNextRender` never runs during the prerender, which is
       exactly the boundary wanted here. */
    afterNextRender(() => this.mountCaptcha());
  }

  /** Sends the message, or opens the visitor's mail app when no key is configured. */
  async submit(): Promise<void> {
    if (this.busy()) return;

    const value = this.form.getRawValue();

    /* The honeypot: a field no person fills in and no screen reader announces.
       A message with it filled is dropped without sending anything — and told
       the same thing a real sender is, so a bot learns nothing. */
    if (value.botcheck) {
      this.form.reset();
      this.say('Thank you — your message was sent.', 'ok');
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.say('Please fill in the required fields.', 'error');
      return;
    }

    const message: ContactMessage = {
      name: value.name.trim(),
      email: value.email.trim(),
      topic: value.subject,
      message: value.message.trim(),
    };

    if (!this.delivery.configured) {
      this.openMailApp(message);
      return;
    }

    const token = this.captchaToken();

    if (this.delivery.captcha && !token) {
      this.say('Please complete the check below, then press Send again.', 'error');
      return;
    }

    this.busy.set(true);
    this.say('Sending…', '');

    try {
      await this.delivery.send(message, token);
      this.form.reset();
      /* A captcha token is single-use: clear it whether or not the message
         sent, or the next attempt would post a token the service has seen. */
      this.resetCaptcha();
      this.say('Thank you — your message was sent. I will read it.', 'ok');
    } catch {
      this.resetCaptcha();
      this.say(
        'The message could not be sent. Please write to contact@rajatmalik.dev instead.',
        'error',
      );
    } finally {
      this.busy.set(false);
    }
  }

  private say(text: string, kind: StatusKind): void {
    this.status.set({ text, kind });
  }

  /* Mounts the hCaptcha widget Web3Forms requires. The widget is in the markup,
     hidden; the attributes have to be set before the provider's script scans for
     it, because hCaptcha cannot change its size or theme after it renders. */
  private mountCaptcha(): void {
    if (!this.delivery.captcha) return;

    const view = this.document.defaultView;
    const widget = this.document.querySelector<HTMLElement>('.h-captcha');

    if (view && widget) {
      widget.setAttribute(
        'data-size',
        view.matchMedia('(min-width: 420px)').matches ? 'normal' : 'compact',
      );
      widget.setAttribute(
        'data-theme',
        this.document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
      );
    }

    this.captchaReady.set(true);

    const script = this.document.createElement('script');
    script.src = 'https://web3forms.com/client/script.js';
    script.async = true;
    script.defer = true;
    this.document.body.appendChild(script);
  }

  private captchaToken(): string {
    const field = this.document.querySelector<HTMLTextAreaElement>('[name="h-captcha-response"]');
    if (field?.value) return field.value;

    const view = this.document.defaultView as HCaptchaWindow | null;
    return view?.hcaptcha?.getResponse?.() ?? '';
  }

  private resetCaptcha(): void {
    const view = this.document.defaultView as HCaptchaWindow | null;
    view?.hcaptcha?.reset?.();
  }

  /* The no-key fallback: compose the message in the visitor's own mail app,
     which reaches the same inbox without a service in the middle. */
  private openMailApp(message: ContactMessage): void {
    const subject = encodeURIComponent(`DeepWork — ${message.topic}`);
    const body = encodeURIComponent(
      `Name: ${message.name}\nEmail: ${message.email}\n\n${message.message}`,
    );

    this.document.defaultView?.location.assign(
      `mailto:${SITE.contactEmail}?subject=${subject}&body=${body}`,
    );
    this.say('Opening your email app…', '');
  }
}
