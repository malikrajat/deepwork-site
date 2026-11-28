/** Options the page passes to `hcaptcha.render`. */
export interface HCaptchaRenderOptions {
  sitekey: string;
  theme?: 'light' | 'dark';
  size?: 'normal' | 'compact';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

/** The global API `https://js.hcaptcha.com/1/api.js` installs. */
export interface HCaptchaApi {
  render(container: HTMLElement, options: HCaptchaRenderOptions): string;
  reset(widgetId?: string): void;
  remove(widgetId: string): void;
}

declare global {
  interface Window {
    hcaptcha?: HCaptchaApi;
    /** Global the hCaptcha script calls once its SDK has finished setting up. */
    __deepworkHcaptchaLoaded?: () => void;
  }
}

/**
 * `recaptchacompat=off` is what Web3Forms asks for. hCaptcha defaults it to
 * `on`, which installs a `window.grecaptcha` shim this page has no use for.
 */
const SCRIPT_URL = 'https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off';

/**
 * hCaptcha parses the query parameters above on DOM ready, so the script's own
 * `load` event can fire before the SDK is usable — calling `render` from there
 * races it. The documented safe point is the `onload` query parameter, which is
 * why the URL points at this global instead of resolving on `load`.
 */
const ONLOAD_HOOK = '__deepworkHcaptchaLoaded';

let pending: Promise<HCaptchaApi> | null = null;

/**
 * Loads the hCaptcha script once and resolves with its API.
 *
 * The script is inserted from here rather than written into `index.html`: the
 * contact page's Content-Security-Policy allows the host, and inserting it from
 * the bundle means a browser that blocks the third-party script reports a
 * failure the form can show, instead of an invisible empty box.
 *
 * A failed load clears the cached promise so a later visit can try again
 * instead of inheriting the rejection forever.
 */
export function loadHCaptcha(): Promise<HCaptchaApi> {
  const existing: HCaptchaApi | undefined = window.hcaptcha;
  if (existing) {
    return Promise.resolve(existing);
  }
  if (pending) {
    return pending;
  }

  pending = new Promise<HCaptchaApi>((resolve, reject): void => {
    const script: HTMLScriptElement = document.createElement('script');

    window[ONLOAD_HOOK] = (): void => {
      delete window[ONLOAD_HOOK];
      if (window.hcaptcha) {
        resolve(window.hcaptcha);
        return;
      }
      reject(new Error('hCaptcha did not expose its API'));
    };

    script.src = `${SCRIPT_URL}&onload=${ONLOAD_HOOK}`;
    script.async = true;
    script.defer = true;
    script.addEventListener('error', (): void => {
      delete window[ONLOAD_HOOK];
      // Leave no broken tag behind; a retry has to start from a clean head.
      script.remove();
      reject(new Error('The hCaptcha script could not be loaded'));
    });
    document.head.appendChild(script);
  }).catch((error: unknown): never => {
    pending = null;
    throw error;
  });

  return pending;
}
