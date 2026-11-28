import { inject, Service } from '@angular/core';

import { Web3FormsService } from './web3forms.service';

/** What the visitor typed, already validated by the form. */
export interface ContactMessage {
  name: string;
  email: string;
  topic: string;
  message: string;
}

/**
 * Delivers one contact message through Web3Forms.
 *
 * The transport lives in {@link Web3FormsService}, which owns the endpoint and
 * the access key; this class only maps the visitor's fields onto the reserved
 * Web3Forms names. `email` is what Web3Forms uses as the reply-to address, so a
 * reply goes to the visitor.
 */
@Service()
export class ContactService {
  private readonly web3Forms = inject(Web3FormsService);

  readonly configured = this.web3Forms.configured;
  readonly provider = this.web3Forms.provider;
  readonly captcha = this.web3Forms.captcha;

  /**
   * Sends one message and resolves only when Web3Forms accepted it.
   *
   * The captcha token is optional here on purpose: the endpoint is what decides
   * whether it needs one. A missing token becomes the service's own refusal,
   * which the form turns into "tick the box and send again".
   */
  async send(message: ContactMessage, captchaToken: string | null): Promise<void> {
    const fields: Record<string, string> = {
      subject: 'New message from DeepWork',
      /* Web3Forms uses this as the sender name on the notification. */
      from_name: message.name.trim(),
      /* Web3Forms uses this as the reply-to address. */
      email: message.email.trim(),
      message: message.message.trim(),
    };

    if (message.topic) fields['topic'] = message.topic;
    if (captchaToken) fields['h-captcha-response'] = captchaToken;

    await this.web3Forms.send(fields);
  }
}
