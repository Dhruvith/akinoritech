import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import gsap from 'gsap';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, CAPABILITY_ROWS } from '@/data/siteData';
import { PageMeta } from '@/components/PageMeta';
import { VantaBackdrop } from '@/components/VantaBackdrop';
import { CopyEmail } from '@/components/uilab/CopyEmail';
import { FloatingLabelInput, FloatingLabelTextarea } from '@/components/uilab/FloatingLabel';
import { EmailTypoField } from '@/components/uilab/EmailTypoFix';
import { SelectMenu, type SelectOption } from '@/components/uilab/SelectMenu';
import { SendButton } from '@/components/uilab/SendButton';
import { PromiseToastPill, type PromiseToastStatus } from '@/components/uilab/PromiseToast';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

const SERVICE_OPTIONS: SelectOption[] = [
  ...CAPABILITY_ROWS.map((c) => ({
    value: c.name,
    label: c.name,
    detail: c.track === 'Core Solution' ? 'Core' : 'Practice',
  })),
  { value: 'General Inquiry', label: 'General Inquiry', detail: 'Advisory' },
];

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100),
  email: z.string().trim().email('Enter a valid work email (e.g. name@company.com).').max(160),
  company: z.string().trim().min(2, 'Please enter your company name.').max(120),
  service: z.string().trim().min(1, 'Please select a service.'),
  message: z.string().trim().min(10, 'Share a short project note (at least 10 characters).').max(3000),
  // Honeypot spam trap — hidden from real users.
  website: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof ContactSchema>;

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<number>(Date.now());

  const [mapLoaded, setMapLoaded] = useState(false);
  const [toastStatus, setToastStatus] = useState<PromiseToastStatus>('idle');
  const [toastMessage, setToastMessage] = useState('');
  const [delivered, setDelivered] = useState(false);
  const [backendUnavailable, setBackendUnavailable] = useState(false);
  const [lastValues, setLastValues] = useState<ContactFormValues | null>(null);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors, dirtyFields, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      service: '',
      message: '',
      website: '',
    },
  });

  const nameVal = watch('name');
  const companyVal = watch('company');
  const messageVal = watch('message');
  const emailVal = watch('email');
  const serviceVal = watch('service');

  // Pre-fill service & message when navigating from Capabilities DataTable / Services.
  useEffect(() => {
    const services = searchParams.get('services');
    if (!services) return;
    const first = services.split(',')[0]?.trim();
    const matched = SERVICE_OPTIONS.find(
      (opt) => opt.value.toLowerCase() === first?.toLowerCase(),
    );
    if (matched) setValue('service', matched.value, { shouldDirty: true });
    setValue(
      'message',
      `I would like to discuss the following capabilities:\n- ${services
        .split(',')
        .map((s) => s.trim())
        .join('\n- ')}\n`,
      { shouldDirty: true },
    );
  }, [searchParams, setValue]);

  // Mild GSAP entrance choreography (honors prefers-reduced-motion).
  useEffect(() => {
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-contact-hero]', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('[data-contact-col]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, gridRef);
    return () => ctx.revert();
  }, [reduceMotion]);

  async function submitToBackend(values: ContactFormValues) {
    setLastValues(values);
    setBackendUnavailable(false);
    setToastStatus('loading');
    setToastMessage('Sending your inquiry…');

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          startedAt: startedAtRef.current,
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : null;

      if (!res.ok) {
        if (res.status === 404 || res.status === 503 || data?.code === 'NOT_CONFIGURED') {
          setBackendUnavailable(true);
        }
        throw new Error(
          data?.error ||
            'Email delivery endpoint is offline in this preview. You can send via your email client below.',
        );
      }

      setToastStatus('success');
      setToastMessage('Inquiry sent — we will reply shortly.');
      setDelivered(true);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Could not reach the server. Please try again or email hr@akinoritech.com.';
      if (!backendUnavailable) setBackendUnavailable(true);
      setToastStatus('error');
      setToastMessage(msg.length > 62 ? 'Could not send right now.' : msg);
    }
  }

  const mailtoValues = lastValues ?? {
    name: nameVal,
    email: emailVal,
    company: companyVal,
    service: serviceVal || 'General Inquiry',
    message: messageVal,
  };

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `[AKINORITECH] ${mailtoValues.service || 'Inquiry'} — ${mailtoValues.company || mailtoValues.name || 'Website'}`,
  )}&body=${encodeURIComponent(
    `Name: ${mailtoValues.name}\nWork Email: ${mailtoValues.email}\nCompany: ${mailtoValues.company}\nService: ${mailtoValues.service}\n\n${mailtoValues.message}\n`,
  )}`;

  return (
    <div ref={gridRef}>
      <PageMeta
        title="Contact — AKINORITECH"
        description="Contact Akinori Technologies. 784 Summer Palm Ct, Sanford, Florida, 32771. Phone: +1 469 999 6855. Email: hr@akinoritech.com."
      />

      {/* ───────────────────────── CALM NAVY MASTHEAD + MILD VANTA.JS ───────────────────────── */}
      <section ref={heroRef} className="relative bg-[#061224] text-white pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden">
        <VantaBackdrop mode="net" className="opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061224]/70 via-[#061224]/55 to-[#061224]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p
            data-contact-hero
            className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b9d9f6] mb-5"
          >
            Let’s Connect
          </p>
          <h1
            data-contact-hero
            className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.032em] leading-[1.06] max-w-3xl"
          >
            Start a conversation with our team.
          </h1>
          <p
            data-contact-hero
            className="mt-5 max-w-2xl text-[17px] sm:text-[18px] leading-[1.65] text-[#d0dceb]"
          >
            We’d love to hear from you. Share your business goals or technology challenge and our
            Sanford, Florida team will follow up directly.
          </p>
        </div>
      </section>

      {/* ───────────────────────── TWO-COLUMN CONTACT (DETAILS + FORM) ───────────────────────── */}
      <section className="bg-[#f4f6f9] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN — DETAILS */}
          <aside data-contact-col className="lg:col-span-5 min-w-0 space-y-6">
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-raised">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-2">
                Direct Contact
              </p>
              <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground mb-6">
                Get in Touch
              </h2>

              <div className="divide-y divide-border border-y border-border">
                <div className="py-5">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin className="size-4 text-accent-cobalt shrink-0" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                      Our Location
                    </span>
                  </div>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-1.5 text-[15px] font-medium text-foreground hover:text-accent-cobalt transition-colors leading-relaxed"
                  >
                    <span>{BRAND.address}</span>
                    <ArrowUpRight className="size-4 shrink-0 mt-1 text-muted-foreground" aria-hidden="true" />
                  </a>
                </div>

                <div className="py-5">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1.5">
                    <Phone className="size-4 text-accent-cobalt shrink-0" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                      Call Us On
                    </span>
                  </div>
                  <CopyEmail
                    email={BRAND.phone}
                    href={BRAND.phoneHref}
                    copiedText="Phone copied"
                    className="-ml-2 max-w-full"
                  />
                </div>

                <div className="py-5">
                  <div className="flex items-center gap-2 text-muted-foreground mb-1.5">
                    <Mail className="size-4 text-accent-cobalt shrink-0" aria-hidden="true" />
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                      Email Us
                    </span>
                  </div>
                  <CopyEmail
                    email={BRAND.email}
                    href={BRAND.emailHref}
                    copiedText="Copied"
                    className="-ml-2 max-w-full"
                  />
                </div>
              </div>

              <p className="mt-5 text-[13px] leading-relaxed text-muted-foreground">
                Akinori Technologies · U.S.-based IT consulting &amp; professional services.
              </p>
            </div>

            {/* Privacy-respecting Sanford, FL Map */}
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-raised">
              {mapLoaded ? (
                <iframe
                  title="Akinori Technologies Office — Sanford, Florida"
                  src={BRAND.mapsEmbedUrl}
                  className="w-full h-64 sm:h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="h-64 sm:h-72 bg-[#061224] text-white flex flex-col items-center justify-center p-6 text-center ink-grid">
                  <MapPin className="size-6 text-[#b9d9f6] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">Sanford, Florida</p>
                  <p className="mt-1.5 text-[13px] text-white/65 max-w-xs leading-relaxed">
                    Google Maps stays paused until you choose to load it.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="inline-flex h-11 touch-manipulation items-center rounded-full bg-white px-5 text-[13px] font-semibold text-[#061224] hover:bg-[#dcebfb] transition-colors cursor-pointer"
                    >
                      Accept &amp; Load Map
                    </button>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 touch-manipulation items-center gap-1 rounded-full border border-white/25 px-5 text-[13px] font-medium text-white hover:bg-white/10 transition-colors"
                    >
                      Open Maps
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT COLUMN — FORM */}
          <div data-contact-col className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 lg:p-10 shadow-raised">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-accent-cobalt mb-2">
                Send a Message
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
                Tell us how we can help
              </h2>
              <p className="mt-2 text-[15px] text-muted-foreground">
                All fields are required so we can route your inquiry accurately.
              </p>

              {delivered ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-2xl border border-[#bfdbfe] bg-[#f4f8fe] p-8 text-center space-y-5"
                >
                  <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#0a4da2]/12 text-accent-cobalt">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Message received
                    </h3>
                    <p className="text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-foreground">{lastValues?.name}</strong>.
                      Your inquiry regarding{' '}
                      <strong className="text-foreground">{lastValues?.service}</strong> has been
                      sent to {BRAND.email}.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDelivered(false);
                      setToastStatus('idle');
                      reset();
                      startedAtRef.current = Date.now();
                    }}
                    className="inline-flex h-11 touch-manipulation items-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-foreground hover:bg-muted transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(submitToBackend)}
                  className="mt-8 space-y-5"
                  noValidate
                >
                  {/* Honeypot spam trap */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Leave this field empty</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register('website')}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FloatingLabelInput
                      label="Full name"
                      autoComplete="name"
                      value={nameVal}
                      error={errors.name?.message}
                      valid={Boolean(dirtyFields.name && !errors.name && nameVal.length >= 2)}
                      {...register('name')}
                    />
                    <FloatingLabelInput
                      label="Company"
                      autoComplete="organization"
                      value={companyVal}
                      error={errors.company?.message}
                      valid={Boolean(dirtyFields.company && !errors.company && companyVal.length >= 2)}
                      {...register('company')}
                    />
                  </div>

                  <Controller
                    control={control}
                    name="email"
                    render={({ field }) => (
                      <EmailTypoField
                        label="Work email"
                        name={field.name}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={errors.email?.message}
                      />
                    )}
                  />

                  <Controller
                    control={control}
                    name="service"
                    render={({ field }) => (
                      <SelectMenu
                        label="Service of interest"
                        options={SERVICE_OPTIONS}
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.service?.message}
                      />
                    )}
                  />

                  <FloatingLabelTextarea
                    label="Message"
                    rows={5}
                    value={messageVal}
                    error={errors.message?.message}
                    {...register('message')}
                  />

                  {/* Honest fallback when backend serverless function isn't deployed in preview */}
                  {backendUnavailable && (
                    <div
                      role="alert"
                      className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-[13.5px] text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <p className="leading-snug">
                        This preview doesn’t have the <code className="font-mono-tech text-xs">/api/contact</code>{' '}
                        Resend function live yet. Send directly via your email client instead:
                      </p>
                      <a
                        href={mailtoHref}
                        className="inline-flex h-10 shrink-0 touch-manipulation items-center justify-center gap-1.5 rounded-full bg-[#061224] px-4 text-xs font-semibold text-white hover:bg-accent-cobalt transition-colors"
                      >
                        <Mail className="size-3.5" aria-hidden="true" />
                        <span>Open email</span>
                      </a>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4">
                    <PromiseToastPill
                      status={toastStatus}
                      message={toastMessage}
                      onRetry={
                        lastValues ? () => void submitToBackend(lastValues) : undefined
                      }
                    />
                    <SendButton
                      type="submit"
                      label={isSubmitting ? 'Sending…' : 'Send message'}
                      sentLabel="Sent"
                      className="w-full sm:w-auto shrink-0"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
