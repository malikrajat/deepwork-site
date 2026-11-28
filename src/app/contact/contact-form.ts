import { Component, DOCUMENT, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CONTACT_URL, SITE } from '../core/site';
import type { ContactMessage } from './contact.service';
import { ContactService } from './contact.service';
import { HCaptchaWidget } from './hcaptcha-widget';

type StatusKind = '' | 'ok' | 'error';

interface Status {
  text: string;
  kind: StatusKind;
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
 * Delivery is the same mechanism as the reference site's public contact and
 * support pages: `Web3FormsService` posts `FormData` through `fetch`, requires
 * `success === true` in the answer, and surfaces the service's own refusal
 * wording. The captcha token is optional — a widget that fails to load must not
 * make the form unsendable — and the endpoint, not the page, decides whether
 * the token is required.
 */
@Component({
  selector: '[data-contact-root]',
  imports: [ReactiveFormsModule, HCaptchaWidget],
  templateUrl: './contact-form.html',
})
export class ContactForm {
  private readonly document = inject(DOCUMENT);
  private readonly formBuilder = inject(FormBuilder);
  private readonly delivery = inject(ContactService);
  private readonly captcha = viewChild(HCaptchaWidget);

  readonly contactUrl = CONTACT_URL;
  readonly contactEmail = SITE.contactEmail;

  /* What the delivery configuration says the form will actually do. */
  readonly wired = this.delivery.configured;
  readonly provider = this.delivery.provider;
  readonly captchaRequired = this.delivery.captcha;

  readonly status = signal<Status>({ text: '', kind: '' });
  readonly busy = signal(false);

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    /* Kept under the name `subject` because that is the field the page posts
       and the `mailto:` fallback opens with; the value is the topic. */
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.maxLength(6000)]],
    botcheck: [''],
  });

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

    this.busy.set(true);
    this.say('Sending…', '');

    try {
      /* The token is optional on purpose: the endpoint decides. A missing token
         produces the service's own refusal, which `describeFailure` turns into
         a sentence a visitor can act on. */
      await this.delivery.send(message, this.captcha()?.token() ?? null);
      this.form.reset();
      this.captcha()?.reset();
      this.say('Thank you — your message was sent. I will read it.', 'ok');
    } catch (error: unknown) {
      /* The token is single-use, so a failed attempt leaves it spent. */
      this.captcha()?.reset();
      this.say(this.describeFailure(error), 'error');
    } finally {
      this.busy.set(false);
    }
  }

  /**
   * Turns whatever came back into something the visitor can act on.
   *
   * A missing or rejected captcha is the one failure worth translating: the
   * endpoint answers "hCaptcha Token is mandatory", which means nothing to
   * someone looking at a checkbox. Everything else keeps the service's own
   * wording, which names the real problem.
   */
  private describeFailure(error: unknown): string {
    const reason = error instanceof Error ? error.message : '';

    if (/captcha/i.test(reason)) {
      return `The spam check was not completed. Tick the box under the form and send again, or email ${SITE.contactEmail} directly.`;
    }

    return reason || `The message could not be sent. Please write to ${SITE.contactEmail} instead.`;
  }

  private say(text: string, kind: StatusKind): void {
    this.status.set({ text, kind });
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
