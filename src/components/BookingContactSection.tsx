import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { PHOTOGRAPHY_TYPE_OPTIONS } from '../data/portfolioData';

interface BookingContactSectionProps {
  preselectedType: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  photographyType: string;
  preferredDate: string;
  location: string;
  projectDetails: string;
}

const INITIAL_FORM_STATE: FormState = {
  fullName: '',
  email: '',
  phone: '',
  photographyType: 'Traditional or White Wedding',
  preferredDate: '',
  location: '',
  projectDetails: '',
};

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  const digits = trimmed.replace(/[^\d]/g, '');
  return /^[+\d\s().-]{7,25}$/.test(trimmed) && digits.length >= 7;
}

export function BookingContactSection({
  preselectedType,
}: BookingContactSectionProps) {
  const [formState, setFormState] = useState<FormState>(INITIAL_FORM_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionOutcome, setSubmissionOutcome] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedType) {
      setFormState((prev) => ({
        ...prev,
        photographyType: preselectedType,
      }));
    }
  }, [preselectedType]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (formState.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!isValidEmail(formState.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!isValidPhone(formState.phone)) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!formState.photographyType) {
      errors.photographyType = 'Please choose what you are planning.';
    }
    if (!formState.preferredDate) {
      errors.preferredDate = 'Please choose a preferred date.';
    }
    if (formState.location.trim().length < 2) {
      errors.location = 'Please enter the city and country.';
    }
    if (formState.projectDetails.trim().length < 15) {
      errors.projectDetails = 'Please tell me a little about your wedding, celebration or shoot.';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionOutcome(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });

      const payload = await response.json();

      if (response.ok && payload.delivered === true) {
        setSubmissionOutcome({
          type: 'success',
          message: payload.message || 'Thank you. Your enquiry has been sent.',
        });
        setFormState({
          ...INITIAL_FORM_STATE,
          photographyType: preselectedType || INITIAL_FORM_STATE.photographyType,
        });
        return;
      }

      if (payload.errors && typeof payload.errors === 'object') {
        setFieldErrors(payload.errors);
      }

      setSubmissionOutcome({
        type: 'error',
        message:
          payload.message ||
          'Unable to send your enquiry right now. Please try again later.',
      });
    } catch {
      setSubmissionOutcome({
        type: 'error',
        message: 'Unable to send your enquiry right now. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-16 sm:py-28 bg-[#F5F2EC] text-[#171717]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 min-w-0">
            <p className="text-xs uppercase tracking-[0.18em] text-[#747765] mb-4">
              Book With Nora
            </p>

            <h2 className="font-serif text-[2rem] sm:text-5xl font-normal leading-[1.08] tracking-[-0.015em] text-[#171717] mb-5">
              Do you have a date in mind? Let us talk.
            </h2>

            <p className="text-base sm:text-lg text-[#171717]/85 leading-relaxed mb-8">
              Tell me your date, where your wedding or shoot will take place and what you have planned. I will reply with my availability and walk you through what happens next.
            </p>

            <div className="border-t border-[#D9D3C9] pt-6 space-y-5 text-sm text-[#171717]/80">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#747765] mb-1">
                  Where I Work
                </p>
                <p className="text-[#171717] leading-relaxed">
                  I am based in Lagos and shoot across Abuja, Port Harcourt and anywhere in Nigeria. I also travel internationally for weddings and family celebrations abroad.
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#747765] mb-1">
                  What Happens After You Enquire
                </p>
                <p className="leading-relaxed">
                  1. Fill in your date, city and a few notes here. 2. I check my calendar and message you by email or WhatsApp to talk through what you need. 3. Once we agree on your coverage and booking terms, your date is locked in.
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#747765] mb-1">
                  How to Reach Me
                </p>
                <p className="leading-relaxed">
                  Send your details using this form. Please include both your email address and your phone or WhatsApp number so it is easy to reach you across time zones.
                </p>
              </div>

              <div className="pt-2 border-t border-[#D9D3C9]/70 space-y-1">
                <p className="font-medium text-[#171717]">Nora Eze</p>
                <p>Wedding and Celebration Photographer, Lagos, Nigeria</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0 w-full">
            <form onSubmit={handleSubmit} noValidate className="space-y-5 w-full min-w-0">
              <div className="min-w-0">
                <label
                  htmlFor="enquiry-fullName"
                  className="block text-xs uppercase tracking-[0.14em] text-[#171717] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="enquiry-fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formState.fullName}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="Your full name"
                  className="w-full max-w-full min-w-0 min-h-[44px] px-3.5 py-2.5 bg-transparent border border-[#171717]/25 focus:border-[#171717] text-sm text-[#171717] placeholder:text-[#747765]/75 rounded-none"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1.5 text-xs text-[#8C2D19]">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs uppercase tracking-[0.14em] text-[#171717] mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full max-w-full min-w-0 min-h-[44px] px-3.5 py-2.5 bg-transparent border border-[#171717]/25 focus:border-[#171717] text-sm text-[#171717] placeholder:text-[#747765]/75 rounded-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-[#8C2D19]">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs uppercase tracking-[0.14em] text-[#171717] mb-2"
                  >
                    Phone or WhatsApp Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="+234 800 000 0000 or international number"
                    className="w-full max-w-full min-w-0 min-h-[44px] px-3.5 py-2.5 bg-transparent border border-[#171717]/25 focus:border-[#171717] text-sm text-[#171717] placeholder:text-[#747765]/75 rounded-none"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-[#8C2D19]">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-photographyType"
                    className="block text-xs uppercase tracking-[0.14em] text-[#171717] mb-2"
                  >
                    What Are You Planning? *
                  </label>
                  <select
                    id="enquiry-photographyType"
                    name="photographyType"
                    required
                    value={formState.photographyType}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        photographyType: e.target.value,
                      }))
                    }
                    className="w-full max-w-full min-w-0 min-h-[44px] px-3.5 py-2.5 bg-[#F5F2EC] border border-[#171717]/25 focus:border-[#171717] text-sm text-[#171717] rounded-none"
                  >
                    {PHOTOGRAPHY_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.photographyType && (
                    <p className="mt-1.5 text-xs text-[#8C2D19]">
                      {fieldErrors.photographyType}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="enquiry-preferredDate"
                    className="block text-xs uppercase tracking-[0.14em] text-[#171717] mb-2"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="enquiry-preferredDate"
                    name="preferredDate"
                    type="date"
                    required
                    value={formState.preferredDate}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        preferredDate: e.target.value,
                      }))
                    }
                    className="w-full max-w-full min-w-0 min-h-[44px] px-3.5 py-2.5 bg-transparent border border-[#171717]/25 focus:border-[#171717] text-sm text-[#171717] rounded-none appearance-none"
                  />
                  {fieldErrors.preferredDate && (
                    <p className="mt-1.5 text-xs text-[#8C2D19]">
                      {fieldErrors.preferredDate}
                    </p>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="enquiry-location"
                  className="block text-xs uppercase tracking-[0.14em] text-[#171717] mb-2"
                >
                  City and Country *
                </label>
                <input
                  id="enquiry-location"
                  name="location"
                  type="text"
                  required
                  value={formState.location}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, location: e.target.value }))
                  }
                  placeholder="Lagos, Abuja, Port Harcourt, London or another city"
                  className="w-full max-w-full min-w-0 min-h-[44px] px-3.5 py-2.5 bg-transparent border border-[#171717]/25 focus:border-[#171717] text-sm text-[#171717] placeholder:text-[#747765]/75 rounded-none"
                />
                {fieldErrors.location && (
                  <p className="mt-1.5 text-xs text-[#8C2D19]">
                    {fieldErrors.location}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="enquiry-projectDetails"
                  className="block text-xs uppercase tracking-[0.14em] text-[#171717] mb-2"
                >
                  Tell Me About Your Event or Shoot *
                </label>
                <textarea
                  id="enquiry-projectDetails"
                  name="projectDetails"
                  rows={4}
                  required
                  value={formState.projectDetails}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      projectDetails: e.target.value,
                    }))
                  }
                  placeholder="Share your wedding dates, church or traditional venue, guest count, family session details or brand shoot ideas."
                  className="w-full max-w-full min-w-0 px-3.5 py-3 bg-transparent border border-[#171717]/25 focus:border-[#171717] text-sm text-[#171717] placeholder:text-[#747765]/75 resize-y rounded-none"
                />
                {fieldErrors.projectDetails && (
                  <p className="mt-1.5 text-xs text-[#8C2D19]">
                    {fieldErrors.projectDetails}
                  </p>
                )}
              </div>

              {submissionOutcome && (
                <div
                  role="alert"
                  className={`p-4 border text-sm ${
                    submissionOutcome.type === 'success'
                      ? 'bg-[#747765]/12 border-[#747765] text-[#171717]'
                      : 'bg-[#8C2D19]/8 border-[#8C2D19] text-[#171717]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {submissionOutcome.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#747765] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#8C2D19] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <p className="text-xs leading-relaxed text-[#171717]">
                      {submissionOutcome.message}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#171717] hover:bg-[#A7835B] disabled:opacity-60 text-[#F5F2EC] hover:text-[#171717] text-xs uppercase tracking-[0.14em] font-medium px-7 py-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending Enquiry...' : 'Get in Touch With Nora'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
