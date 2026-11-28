import { Service } from '@angular/core';

import { CONTACT_DELIVERY } from './contact-delivery';

/** The subset of Web3Forms' answer the form acts on. */
interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

/**
 * The one place a Web3Forms submission is posted from.
 *
 * Every field that mails the operator goes through here, so the endpoint and
 * the access key come from `contact-delivery.ts` exactly once. A second copy of
 * this logic is how a form ends up posting to the wrong key — or to a key that
 * no longer matches — while still looking correct in review.
 *
 * `FormData` is the shape Web3Forms documents first: the browser sets the
 * multipart boundary itself, so no `Content-Type` header is written here.
 * Setting it by hand strips the boundary and the endpoint sees an unparseable
 * body.
 *
 * `fetch`, not `HttpClient`: this is a third-party form endpoint, and nothing
 * from the app's HTTP layer belongs on the request. The response is checked for
 * **both** an HTTP success and `success === true` — a 200 with a body that is
 * not Web3Forms' success object is a refusal, not a delivery. That distinction
 * is what stops the page from saying "sent" when nothing was sent.
 */
@Service()
export class Web3FormsService {
  /** Whether the build has an endpoint and a key; without one the form opens a mail app. */
  readonly configured = Boolean(CONTACT_DELIVERY.endpoint && CONTACT_DELIVERY.accessKey);

  /** The service that will carry the message, named in the note under the button. */
  readonly provider = CONTACT_DELIVERY.provider;

  /** Whether the build asks the page to render the spam check. */
  readonly captcha = CONTACT_DELIVERY.captcha;

  /**
   * Posts one submission.
   *
   * Resolves only when Web3Forms has accepted it. Anything else — a refusal, a
   * CAPTCHA failure, a non-JSON page, a network drop — is an error carrying the
   * service's own wording, because that wording names the real problem.
   */
  async send(fields: Readonly<Record<string, string>>): Promise<void> {
    const body = new FormData();
    body.set('access_key', CONTACT_DELIVERY.accessKey);

    for (const [name, value] of Object.entries(fields)) {
      /* Web3Forms drops empty fields itself; sending them only makes the email
         body noisier. */
      if (value) body.set(name, value);
    }

    let response: Response;

    try {
      response = await fetch(CONTACT_DELIVERY.endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body,
      });
    } catch {
      throw new Error(
        'Could not reach the mail service. Check your connection and try again, or email me directly.',
      );
    }

    /* Web3Forms answers JSON on the good path and on most refusals, but its
       hCaptcha failures come back as an HTML error page with the reason in a
       `<p class="message">`. Reading the body once, then trying JSON, keeps that
       reason instead of replacing it with a status code. */
    const text = await response.text();
    let result: Web3FormsResponse | null = null;

    try {
      result = JSON.parse(text) as Web3FormsResponse;
    } catch {
      result = null;
    }

    if (!response.ok || result?.success !== true) {
      const htmlMessage =
        /<p class="message">([^<]+)<\/p>/i.exec(text)?.[1]?.trim() ??
        /<h1>([^<]+)<\/h1>/i.exec(text)?.[1]?.trim();

      throw new Error(
        result?.message ??
          htmlMessage ??
          `The mail service refused the message (${response.status}).`,
      );
    }
  }
}
