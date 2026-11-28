/**
 * The documents' only script: theme, cookie settings and the copy button.
 *
 * Deliberately small and dependency-free. Everything on these pages reads
 * without it — this adds a control, it does not render content. It sends no
 * request of its own: the documents are not counted by the visit counter, and
 * they load no advertising.
 *
 * The contact page does not load this file. Its form is an Angular component,
 * so its theme, copy button and captcha live in `src/app/contact/`; this script
 * serves the static documents that remain — privacy, terms, cookies, about and
 * the guides.
 *
 * The theme key is the same one `src/app/core/theme.ts` uses, so a choice made
 * on the home page applies here and the other way round.
 */
(function () {
  'use strict';

  var THEME_KEY = 'deepwork-site-theme';
  var root = document.documentElement;

  /* ---------- Theme ---------- */
  var toggle = document.querySelector('[data-theme-toggle]');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function describe(theme) {
    return theme === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme';
  }

  if (toggle) {
    /* The button ships with `hidden` so that a visitor without JavaScript never
       meets a control that cannot do anything. This is the line that shows it. */
    toggle.hidden = false;
    toggle.setAttribute('aria-label', describe(currentTheme()));

    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      toggle.setAttribute('aria-label', describe(next));

      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (error) {
        /* Private mode or blocked storage: the theme still applies to this page
           view, which is the part the visitor asked for. */
      }
    });
  }

  /* ---------- Cookie settings ----------
     Every page carries one control, because a choice that cannot be changed is
     not much of a choice. Where Google's consent message is loaded, its own
     revocation screen is opened; where it is not — the legal documents load no
     advertising at all — the visitor is sent to the explanation in /cookies/,
     which names the same switches. The button works either way, which is the
     point; a control that silently does nothing is worse than no control. */
  var cookieButtons = document.querySelectorAll('[data-cookie-settings]');

  Array.prototype.forEach.call(cookieButtons, function (button) {
    button.hidden = false;

    button.addEventListener('click', function (event) {
      event.preventDefault();

      if (window.googlefc && typeof window.googlefc.showRevocationMessage === 'function') {
        window.googlefc.showRevocationMessage();
        return;
      }

      window.location.href = '/cookies/#choices';
    });
  });

  /* ---------- Copy the address ---------- */
  var copyButton = document.querySelector('[data-copy]');

  if (copyButton) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      /* No clipboard API — the address is already on screen as selectable text. */
      copyButton.hidden = true;
    } else {
      var copyLabel = copyButton.textContent;
      copyButton.addEventListener('click', function () {
        navigator.clipboard.writeText(copyButton.getAttribute('data-copy')).then(
          function () {
            copyButton.textContent = 'Copied';
            setTimeout(function () {
              copyButton.textContent = copyLabel;
            }, 2000);
          },
          function () {
            copyButton.textContent = 'Copy failed';
            setTimeout(function () {
              copyButton.textContent = copyLabel;
            }, 2000);
          },
        );
      });
    }
  }
})();
