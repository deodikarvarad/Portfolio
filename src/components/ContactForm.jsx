import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { siteConfig } from '../constants/site.js';
import { ContactFormError, sendContactMessage } from '../lib/web3forms.js';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LIMITS = { name: 80, email: 120, subject: 120, message: 3000 };

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Name looks too short.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';

  if (!subject) errors.subject = 'Please add a subject.';
  else if (subject.length < 3) errors.subject = 'Subject looks too short.';

  if (!message) errors.message = 'Please write a message.';
  else if (message.length < 10) errors.message = 'Message should be at least 10 characters.';

  return errors;
}

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name', placeholder: 'Jane Doe' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'jane@company.com' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', placeholder: 'Frontend role at …', full: true },
];

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-bg/60 px-4 py-3 text-[15px] text-fg placeholder:text-subtle/70 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:opacity-60 ${
    hasError ? 'border-red-500/70 focus:ring-red-500/30' : 'border-line hover:border-fg/20 focus:border-accent focus:ring-accent/20'
  }`;

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [feedback, setFeedback] = useState('');
  const honeypotRef = useRef(null);
  const formRef = useRef(null);

  const isSubmitting = status === 'submitting';

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(next)[name] }));
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return; // guard against double submits

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        botcheck: honeypotRef.current?.checked ?? false,
      });
      setStatus('success');
      setFeedback('Thanks for reaching out — your message has been delivered. I’ll get back to you soon.');
      setValues(EMPTY);
      setTouched({});
      setErrors({});
    } catch (error) {
      setStatus('error');
      setFeedback(
        error instanceof ContactFormError ? error.message : 'Something went wrong while sending your message. Please try again.',
      );
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="panel relative p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
            <label htmlFor={`contact-${field.name}`} className="mb-2 block text-sm font-medium text-fg">
              {field.label} <span className="text-subtle" aria-hidden="true">*</span>
            </label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              maxLength={LIMITS[field.name]}
              value={values[field.name]}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              required
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
              className={inputClass(errors[field.name])}
            />
            {errors[field.name] ? (
              <p id={`contact-${field.name}-error`} className="mt-1.5 text-[13px] text-red-500 dark:text-red-400">
                {errors[field.name]}
              </p>
            ) : null}
          </div>
        ))}

        <div className="sm:col-span-2">
          <div className="mb-2 flex items-baseline justify-between">
            <label htmlFor="contact-message" className="block text-sm font-medium text-fg">
              Message <span className="text-subtle" aria-hidden="true">*</span>
            </label>
            <span className="font-mono text-[11px] text-subtle" aria-hidden="true">
              {values.message.length}/{LIMITS.message}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Tell me a bit about the role, project or idea…"
            maxLength={LIMITS.message}
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={isSubmitting}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className={`${inputClass(errors.message)} resize-y`}
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-1.5 text-[13px] text-red-500 dark:text-red-400">
              {errors.message}
            </p>
          ) : null}
        </div>

        {/* Honeypot: invisible to people, tempting to bots. */}
        <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
          <label>
            Leave this unchecked
            <input ref={honeypotRef} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-subtle">Messages go straight to my inbox.</p>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-disabled={isSubmitting}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {/* Live region announces the outcome to screen readers. */}
      <div aria-live="polite" className="empty:hidden">
        {status === 'success' ? (
          <div
            role="status"
            className="mt-5 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-fg"
          >
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <p>{feedback}</p>
          </div>
        ) : null}
        {status === 'error' ? (
          <div role="alert" className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-fg">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-500 dark:text-red-400" aria-hidden="true" />
            <p>
              {feedback} You can also email me at{' '}
              <a href={`mailto:${siteConfig.email}`} className="font-medium underline underline-offset-4">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        ) : null}
      </div>
    </form>
  );
}
