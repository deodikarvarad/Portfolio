/**
 * Minimal client for Web3Forms (https://web3forms.com) — a free form-to-email
 * service. Submissions are delivered to the email address the access key was
 * created for (deodikarvarad@gmail.com).
 *
 * The access key is read from VITE_WEB3FORMS_ACCESS_KEY at build time. Web3Forms
 * keys are designed to be used from the browser: a key can only send mail to its
 * owner's inbox, so it is not a secret credential. It is still kept out of the
 * source code so it can be rotated without a code change.
 */

const ENDPOINT = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 15000;

export const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '';
export const isContactFormConfigured = Boolean(accessKey);

export class ContactFormError extends Error {}

/**
 * Sends the message and resolves only once Web3Forms confirms success.
 * Throws ContactFormError with a user-friendly message otherwise.
 */
export async function sendContactMessage({ name, email, subject, message, botcheck }) {
  if (!isContactFormConfigured) {
    throw new ContactFormError('The contact form isn’t available right now.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Portfolio enquiry: ${subject}`,
        from_name: 'Varad Deodikar — Portfolio',
        name,
        email, // Web3Forms sets this as the reply-to address
        message,
        topic: subject,
        botcheck, // honeypot: Web3Forms rejects the submission if this is truthy
      }),
    });
  } catch (error) {
    throw new ContactFormError(
      error?.name === 'AbortError'
        ? 'The request timed out. Please check your connection and try again.'
        : 'Couldn’t reach the mail service. Please check your connection and try again.',
    );
  } finally {
    clearTimeout(timer);
  }

  let result = null;
  try {
    result = await response.json();
  } catch {
    /* non-JSON response — handled below */
  }

  if (!response.ok || !result?.success) {
    // Keep the service's raw reason out of the UI, but make it visible to the developer.
    if (import.meta.env.DEV) console.warn('[contact] Web3Forms rejected the submission:', result?.message ?? response.status);
    throw new ContactFormError('Your message couldn’t be sent right now. Please try again in a moment.');
  }

  return result;
}
