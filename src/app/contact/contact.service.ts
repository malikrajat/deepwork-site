import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { CONTACT_DELIVERY } from './contact-delivery';

/** What the visitor typed, already validated by the form. */
export interface ContactMessage {
  name: string;
  email: string;
  topic: string;
  message: string;
}

/** Web3Forms' documented answer: `{ success, message }`. */
interface SubmissionResponse {
  success?: boolean;
  message?: string;
}

/**
 * Sends one contact message to Web3Forms.
 *
 * The service is provided by the contact route rather than at the root, and it
 * is deliberately the only place that knows the access key: the key is imported
 * from the generated `contact-delivery.ts`, so it ends up in the contact
 * route's chunk and never in the home page's bundle.
 *
 * The request is `multipart/form-data` built with `FormData`, which is the shape
 * Web3Forms documents and the shape its spam trap expects. Setting the
 * `Content-Type` by hand would omit the boundary and the request would be
 * refused, so the header is left to the browser.
 */
@Injectable()
export class ContactService {
  private readonly http = inject(HttpClient);

  /** Whether a key is configured; without one the form opens a mail app instead. */
  readonly configured = Boolean(CONTACT_DELIVERY.endpoint && CONTACT_DELIVERY.accessKey);

  /** The service that will carry the message, named in the note under the button. */
  readonly provider = CONTACT_DELIVERY.provider;

  /** Whether the service requires an hCaptcha token with every submission. */
  readonly captcha = CONTACT_DELIVERY.captcha;

  /**
   * Posts one message and resolves when the service has accepted it.
   *
   * A refused submission is an error, not a successful response with a flag:
   * the caller only has to handle one failure path. Web3Forms answers a refusal
   * with an HTTP error and, for some configuration problems, an HTML page
   * instead of JSON, so nothing here depends on the body's shape.
   */
  async send(message: ContactMessage, captchaToken: string): Promise<void> {
    const body = new FormData();

    /* Web3Forms routes the message by this key. It is public by design — it can
       only deliver to the inbox that owns it — and is injected at build time. */
    body.append('access_key', CONTACT_DELIVERY.accessKey);
    body.append('name', message.name);
    /* Web3Forms replies to `email` by default, so a reply goes to the visitor. */
    body.append('email', message.email);
    body.append('subject', `DeepWork — ${message.topic}`);
    body.append('topic', message.topic);
    body.append('message', message.message);
    body.append('from_name', 'DeepWork contact form');
    /* The service's own honeypot. Empty is the only truthful value: a person
       cannot fill a field the page never shows them. */
    body.append('botcheck', '');

    if (CONTACT_DELIVERY.captcha) body.append('h-captcha-response', captchaToken);

    const response = await firstValueFrom(
      this.http.post<SubmissionResponse>(CONTACT_DELIVERY.endpoint, body),
    );

    /* A 200 with `success: false` is still a refusal, so both are checked. */
    if (response?.success === false) {
      throw new Error(response.message || 'The form service refused the message.');
    }
  }
}
