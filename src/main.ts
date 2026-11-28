import { provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

import { appConfig } from './app/app.config';

/**
 * Which page this is.
 *
 * The site has two surfaces and they load separately. `/` is the product page,
 * bootstrapped from `App`; `/contact/` is a static document whose form is the
 * `ContactForm` component, mounted on the `[data-contact-root]` element the
 * form occupies. Neither page downloads the other's code: both roots are
 * imported on demand, so the contact bundle never reaches the product page and
 * the product page's sections never reach the contact page.
 *
 * The contact surface needs no HTTP client: its Web3Forms transport uses
 * `fetch`, exactly like the reference site's contact and support forms. That
 * keeps the contact chunk to the form, the captcha widget and the delivery
 * service.
 *
 * There is no router, and this is why: a router costs about 118 kB of JavaScript
 * on every page, and the contact route would have put the product page over its
 * bundle budget. Two paths do not need a routing table; they need a decision,
 * which is this one.
 */
const contactRoot = document.querySelector('[data-contact-root]');

if (contactRoot) {
  import('./app/contact/contact-form')
    .then(({ ContactForm }) => {
      /* The component replaces the static form only once it has loaded. If the
         chunk fails, the `mailto:` form the document already has is still
         there — which is the behaviour a visitor with no JavaScript gets. */
      contactRoot.replaceChildren();

      return bootstrapApplication(ContactForm, {
        providers: [provideBrowserGlobalErrorListeners(), provideZonelessChangeDetection()],
      });
    })
    .catch((error) => {
      console.error('DeepWork contact form failed to start', error);
    });
} else {
  import('./app/app')
    .then(({ App }) => bootstrapApplication(App, appConfig))
    .catch((error) => {
      // Nothing here is allowed to fail silently: a site that comes up blank is
      // worse than one that says why.
      console.error('DeepWork site failed to start', error);
    });
}
