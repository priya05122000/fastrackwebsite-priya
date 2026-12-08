/**
 * Google reCAPTCHA v3, which the API requires on public enquiries. The script
 * is loaded on demand (when the visitor first touches the form), so pages
 * that have no form never load it.
 */
const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

let loading: Promise<void> | null = null;

export function loadRecaptcha(): Promise<void> {
  if (!SITE_KEY) return Promise.reject(new Error("NEXT_PUBLIC_RECAPTCHA_SITE_KEY is not set"));
  if (window.grecaptcha) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error("Could not load reCAPTCHA"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

/** A fresh token for one submission. `action` names what is being protected. */
export async function getRecaptchaToken(action: string): Promise<string> {
  await loadRecaptcha();
  const grecaptcha = window.grecaptcha;
  if (!grecaptcha || !SITE_KEY) throw new Error("reCAPTCHA is unavailable");
  return new Promise((resolve, reject) => {
    grecaptcha.ready(() => grecaptcha.execute(SITE_KEY, { action }).then(resolve, reject));
  });
}
