import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useGSAPSection, registerDefaultReveals } from '../hooks/useGSAPAnimations';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import MagneticButton from './MagneticButton';
import { MorphStatusIcon } from './MorphStatusIcon';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Exact iPortfolio 2-column Contact section on `#ffffff`.
 * Left elevated white card: contact rows with `44px` circular soft-blue icons.
 * Right elevated white card: validation-ready form with rounded pill `#149ddd` submit button.
 */
export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', whatsappUrl: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitMorph, setSubmitMorph] = useState('idle');
  const [copyMorph, setCopyMorph] = useState('idle');

  const handleCopyEmail = async () => {
    if (copyMorph === 'loading') return;
    setCopyMorph('loading');
    try {
      await navigator.clipboard?.writeText(siteConfig.email);
    } catch {
      // Fallback ignored; still morph gracefully
    }
    setTimeout(() => {
      setCopyMorph('success');
      setTimeout(() => setCopyMorph('idle'), 1700);
    }, 380);
  };

  useGSAPSection(sectionRef, (gsap, ScrollTrigger, el) => {
    registerDefaultReveals(gsap, el);
  });

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = 'Please enter at least 12 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    setSubmitting(true);
    setSubmitMorph('loading');
    setStatus({ type: 'idle', message: '', whatsappUrl: '' });

    try {
      const formattedMessage = [
        'Hi Aman, I reached out via your portfolio!',
        '',
        `*Name:* ${form.name.trim()}`,
        `*Email:* ${form.email.trim()}`,
        `*Subject:* ${form.subject.trim()}`,
        '',
        '*Message:*',
        form.message.trim(),
      ].join('\n');

      const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`;

      await new Promise((resolve) => setTimeout(resolve, 480));
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      setForm(INITIAL_FORM);
      setSubmitMorph('success');
      setStatus({
        type: 'success',
        message: 'WhatsApp opened with your message details pre-filled!',
        whatsappUrl,
      });
      setTimeout(() => setSubmitMorph('idle'), 2800);
    } catch {
      setSubmitMorph('idle');
      setStatus({
        type: 'error',
        message: `Could not open WhatsApp right now. Please message directly at ${siteConfig.phoneDisplay}.`,
        whatsappUrl: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="surface-white px-6 py-16 sm:px-10 lg:px-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1140px]">
        <div data-reveal className="section-title mb-10">
          <h2>Contact</h2>
          <p className="text-[15px] leading-relaxed text-[#272829]">
            Have an idea, role opportunity, or collaboration in mind? Feel free to get in touch
            using the details below or send a message directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left Info Card */}
          <div
            data-reveal
            data-reveal-x="-20"
            data-reveal-y="16"
            className="ip-card flex flex-col justify-between p-7 lg:col-span-5"
          >
            <div className="space-y-6">
              {/* Location */}
              <div className="group flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#149ddd]/10 text-[#149ddd] transition-colors duration-300 group-hover:bg-[#149ddd] group-hover:text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#050d18]">Location</h3>
                  <p className="mt-0.5 text-sm text-[#5f6672]">{siteConfig.location}</p>
                </div>
              </div>

              {/* Phone (Call directly) */}
              <a
                href={`tel:${siteConfig.phone}`}
                className="group flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#149ddd]/10 text-[#149ddd] transition-colors duration-300 group-hover:bg-[#149ddd] group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#050d18]">Call</h3>
                  <p className="mt-0.5 text-sm text-[#5f6672] group-hover:text-[#149ddd]">
                    {siteConfig.phoneDisplay}
                  </p>
                </div>
              </a>

              {/* Email + Morphing Copy Button */}
              <div className="group flex items-start gap-4">
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email Aman Verma"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#149ddd]/25 bg-gradient-to-b from-[#e6f5fd] to-[#cfeafa] text-[#149ddd] shadow-[inset_0_1px_0_#fff] transition-colors duration-300 group-hover:from-[#1eaef0] group-hover:to-[#118ec9] group-hover:text-white"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading text-lg font-bold text-[#050d18]">Email</h3>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-0.5 block break-words text-sm text-[#5f6672] transition-colors hover:text-[#149ddd]"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email"
                    className={`btn-tactile glass-shimmer mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                      copyMorph === 'success'
                        ? 'btn-tactile-emerald text-white'
                        : 'btn-tactile-light text-[#050d18] hover:text-[#149ddd]'
                    }`}
                  >
                    <MorphStatusIcon
                      state={copyMorph}
                      idleIcon={<Copy className="h-3.5 w-3.5" />}
                      size={14}
                    />
                    <span>
                      {copyMorph === 'loading'
                        ? 'Copying...'
                        : copyMorph === 'success'
                          ? 'Copied!'
                          : 'Copy email'}
                    </span>
                  </button>
                </div>
              </div>

              {/* GitHub */}
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#149ddd]/10 text-[#149ddd] transition-colors duration-300 group-hover:bg-[#149ddd] group-hover:text-white">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#050d18]">GitHub</h3>
                  <p className="mt-0.5 text-sm text-[#5f6672] group-hover:text-[#149ddd]">
                    github.com/{siteConfig.githubUsername}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              {siteConfig.linkedinUrl ? (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#149ddd]/10 text-[#149ddd] transition-colors duration-300 group-hover:bg-[#149ddd] group-hover:text-white">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#050d18]">LinkedIn</h3>
                    <p className="mt-0.5 text-sm text-[#5f6672] group-hover:text-[#149ddd]">
                      linkedin.com/in/aman7082
                    </p>
                  </div>
                </a>
              ) : (
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4fafd] text-[#5f6672]">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#050d18]">LinkedIn</h3>
                    <p className="mt-0.5 text-xs text-[#5f6672]">
                      Add your URL in{' '}
                      <code className="rounded bg-[#f4fafd] px-1 py-0.5 text-[#050d18]">
                        src/data/siteConfig.js
                      </code>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Embedded Google Map (fills container 100% edge-to-edge) */}
            <div className="mt-7 flex flex-1 flex-col overflow-hidden rounded-lg border border-[#050d18]/12 bg-[#f4fafd]">
              <div className="relative min-h-[250px] w-full flex-1 overflow-hidden">
                <iframe
                  title={`Google Map — ${siteConfig.location}`}
                  src={siteConfig.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={siteConfig.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center justify-center gap-1.5 border-t border-[#050d18]/10 bg-gradient-to-b from-[#f7fbfe] to-[#e9f4fb] px-4 py-2.5 text-xs font-semibold text-[#149ddd] transition-colors hover:from-[#1eaef0] hover:to-[#118ec9] hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Open {siteConfig.city} in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <form
            data-reveal
            data-reveal-x="20"
            data-reveal-y="16"
            onSubmit={handleSubmit}
            noValidate
            className="ip-card p-7 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-[#272829]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className={`bevel-input w-full rounded-lg px-3.5 py-2.5 text-base text-[#272829] focus:outline-none sm:text-sm ${
                    errors.name ? '!border-red-500' : ''
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-[#272829]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className={`bevel-input w-full rounded-lg px-3.5 py-2.5 text-base text-[#272829] focus:outline-none sm:text-sm ${
                    errors.email ? '!border-red-500' : ''
                  }`}
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium text-[#272829]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                className={`bevel-input w-full rounded-lg px-3.5 py-2.5 text-base text-[#272829] focus:outline-none sm:text-sm ${
                  errors.subject ? '!border-red-500' : ''
                }`}
              />
              {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-[#272829]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={7}
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                className={`bevel-input w-full resize-y rounded-lg px-3.5 py-2.5 text-base text-[#272829] focus:outline-none sm:text-sm ${
                  errors.message ? '!border-red-500' : ''
                }`}
              />
              {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-start gap-2.5 rounded border p-3.5 text-sm ${
                  status.type === 'success'
                    ? 'border-[#149ddd]/40 bg-[#f4fafd] text-[#050d18]'
                    : 'border-red-300 bg-red-50 text-red-800'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#149ddd]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                )}
                <div className="flex flex-col gap-1">
                  <span>{status.message}</span>
                  {status.whatsappUrl && (
                    <a
                      href={status.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#149ddd] underline hover:text-[#0e86be]"
                    >
                      Tap here if WhatsApp didn&apos;t open automatically
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="mt-6 text-center">
              <MagneticButton
                as="button"
                type="submit"
                strength={0.24}
                radius={64}
                disabled={submitting}
                className={`group glass-shimmer btn-tactile rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all disabled:opacity-75 ${
                  submitMorph === 'success'
                    ? 'btn-tactile-emerald'
                    : 'btn-tactile-primary'
                }`}
              >
                <MorphStatusIcon
                  state={submitMorph}
                  idleIcon={<Send className="h-4 w-4" />}
                  size={16}
                />
                <span>
                  {submitMorph === 'loading'
                    ? 'Opening WhatsApp...'
                    : submitMorph === 'success'
                      ? 'Ready on WhatsApp!'
                      : 'Send Message'}
                </span>
                {submitMorph === 'idle' && (
                  <ArrowRight className="arrow-slide h-4 w-4" />
                )}
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
