import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Globe,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  CONTACT_INFO,
  FORM_SPORT_OPTIONS,
  Language,
  UI_COPY,
} from '../data/content';

interface EnquirySectionProps {
  lang: Language;
  selectedSport: string;
  onSelectedSportChange: (sport: string) => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  sport: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  lang,
  selectedSport,
  onSelectedSportChange,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    sport: selectedSport,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    text: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedSport) {
      setValues((prev) => ({ ...prev, sport: selectedSport }));
      setSubmittedPayload(null);
    }
  }, [selectedSport]);

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!current.name.trim()) {
      nextErrors.name = UI_COPY.contact.validationName[lang];
    }
    const digitsOnly = current.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = UI_COPY.contact.validationPhone[lang];
    }
    if (
      current.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())
    ) {
      nextErrors.email = UI_COPY.contact.validationEmail[lang];
    }
    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'sport') {
      onSelectedSportChange(value);
    }
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      'Hello TENNFO SPORTS, I would like to enquire about a project.',
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim() || 'Not provided'}`,
      `Sport / Facility: ${values.sport || 'Not specified'}`,
      `Project Details: ${values.message.trim() || 'Not provided'}`,
    ];

    const formattedText = lines.join('\n');
    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedText
    )}`;

    setSubmittedPayload({ text: formattedText, whatsappUrl });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[#f5f7fa] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.14em] text-[#8a6723]">
            {UI_COPY.contact.kicker[lang]}
          </p>
          <h2 className="font-display-adaptive mt-2.5 text-3xl font-bold tracking-tight text-[#0b1d35] sm:text-4xl [text-wrap:balance]">
            {UI_COPY.contact.title[lang]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#526275]">
            {UI_COPY.contact.description[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Contact Information Panel */}
          <div className="flex flex-col justify-between rounded-lg bg-[#0b1d35] p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-[0.1em] text-white">
                TENNFO SPORTS
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#c6d3e1]">
                {UI_COPY.contact.panelDescription[lang]}
              </p>

              <div className="mt-8 divide-y divide-white/15 border-t border-white/15">
                <div className="flex items-start gap-3.5 py-5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#d7b56d]" />
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-[#d7b56d]">
                      {UI_COPY.contact.phoneLabel[lang]}
                    </div>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-semibold text-white tabular-nums transition-colors duration-150 hover:text-[#d7b56d]"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d7b56d]" />
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-[#d7b56d]">
                      {UI_COPY.contact.locationLabel[lang]}
                    </div>
                    <div className="mt-1 whitespace-pre-line text-sm leading-relaxed font-medium text-[#e2ebf4]">
                      {CONTACT_INFO.address[lang]}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#d7b56d]" />
                  <div>
                    <div className="text-xs font-semibold tracking-wider text-[#d7b56d]">
                      {UI_COPY.contact.websiteLabel[lang]}
                    </div>
                    <a
                      href={CONTACT_INFO.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-base font-medium text-[#e2ebf4] transition-colors duration-150 hover:text-[#d7b56d]"
                    >
                      {CONTACT_INFO.websiteDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-5 text-xs leading-relaxed text-[#9fb2c7]">
              {UI_COPY.contact.privacyNote[lang]}
            </div>
          </div>

          {/* Interactive Project Enquiry Form */}
          <div className="rounded-lg border border-[#e2e8f0] bg-white p-7 sm:p-9 lg:col-span-7">
            {submittedPayload ? (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-[#0b1d35]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e6f4ea] text-[#137333]">
                      <Check className="h-4 w-4" />
                    </span>
                    <span>{UI_COPY.contact.readyTitle[lang]}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#526275]">
                    {UI_COPY.contact.readySubtitle[lang]}
                  </p>

                  <pre className="mt-6 overflow-x-auto rounded-md border border-[#e2e8f0] bg-[#f8fafc] p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-[#182638]">
                    {submittedPayload.text}
                  </pre>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedPayload.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#16874a] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#12703d]"
                  >
                    <span>{UI_COPY.contact.openWhatsappCta[lang]}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#cbd5e1] bg-white px-4 py-3 text-sm font-semibold text-[#0b1d35] whitespace-nowrap transition-colors duration-150 hover:bg-[#f5f7fa]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#137333]" />
                        <span>{UI_COPY.contact.copiedCta[lang]}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#526275]" />
                        <span>{UI_COPY.contact.copyMessageCta[lang]}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#526275] whitespace-nowrap transition-colors duration-150 hover:text-[#0b1d35]"
                  >
                    <Edit3 className="h-4 w-4" />
                    <span>{UI_COPY.contact.editDetailsCta[lang]}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="text-xl font-bold tracking-tight text-[#0b1d35]">
                  {UI_COPY.contact.formTitle[lang]}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-[#33465c]"
                    >
                      {UI_COPY.contact.nameLabel[lang]}{' '}
                      <span aria-hidden="true" className="text-[#b91c1c]">
                        *
                      </span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder={UI_COPY.contact.namePlaceholder[lang]}
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-3 text-sm text-[#182638] placeholder:text-[#94a3b8] transition-colors duration-150 ${
                        errors.name
                          ? 'border-[#b91c1c] bg-[#fef2f2]/40'
                          : 'border-[#cbd5e1] bg-white hover:border-[#94a3b8]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold text-[#33465c]"
                    >
                      {UI_COPY.contact.phoneFieldLabel[lang]}{' '}
                      <span aria-hidden="true" className="text-[#b91c1c]">
                        *
                      </span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder={UI_COPY.contact.phonePlaceholder[lang]}
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-3 text-sm text-[#182638] tabular-nums placeholder:text-[#94a3b8] transition-colors duration-150 ${
                        errors.phone
                          ? 'border-[#b91c1c] bg-[#fef2f2]/40'
                          : 'border-[#cbd5e1] bg-white hover:border-[#94a3b8]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-[#33465c]"
                    >
                      {UI_COPY.contact.emailLabel[lang]}
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder={UI_COPY.contact.emailPlaceholder[lang]}
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-1.5 w-full rounded-md border px-3.5 py-3 text-sm text-[#182638] placeholder:text-[#94a3b8] transition-colors duration-150 ${
                        errors.email
                          ? 'border-[#b91c1c] bg-[#fef2f2]/40'
                          : 'border-[#cbd5e1] bg-white hover:border-[#94a3b8]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Sport / Facility */}
                  <div>
                    <label
                      htmlFor="enquiry-sport"
                      className="block text-xs font-semibold text-[#33465c]"
                    >
                      {UI_COPY.contact.sportLabel[lang]}
                    </label>
                    <select
                      id="enquiry-sport"
                      name="sport"
                      value={values.sport}
                      onChange={(e) => handleFieldChange('sport', e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-[#cbd5e1] bg-white px-3.5 py-3 text-sm text-[#182638] transition-colors duration-150 hover:border-[#94a3b8]"
                    >
                      <option value="">{UI_COPY.contact.sportPlaceholder[lang]}</option>
                      {FORM_SPORT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Details */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold text-[#33465c]"
                    >
                      {UI_COPY.contact.detailsLabel[lang]}
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder={UI_COPY.contact.detailsPlaceholder[lang]}
                      className="mt-1.5 w-full resize-y rounded-md border border-[#cbd5e1] bg-white px-3.5 py-3 text-sm text-[#182638] placeholder:text-[#94a3b8] transition-colors duration-150 hover:border-[#94a3b8]"
                    />
                  </div>

                  {/* Submit Action */}
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0b1d35] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#132d4d]"
                    >
                      <span>{UI_COPY.contact.submitButton[lang]}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
