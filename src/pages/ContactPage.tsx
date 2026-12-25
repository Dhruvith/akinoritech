import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { BRAND } from '@/data/siteData';
import { Reveal } from '@/components/MotionPrimitives';
import { PageMeta } from '@/components/PageMeta';
import { CopyEmail } from '@/components/uilab/CopyEmail';
import { SendButton } from '@/components/uilab/SendButton';

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const services = searchParams.get('services');
    if (!services) return;
    setSubject((prev) => prev || `Consulting inquiry: ${services}`);
    setMessage((prev) =>
      prev ||
      `Hello Akinori Technologies team,\n\nI would like to learn more about the following capabilities:\n- ${services
        .split(',')
        .map((s) => s.trim())
        .join('\n- ')}\n`,
    );
  }, [searchParams]);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address (for example, name@company.com).';
    }
    if (!subject.trim()) next.subject = 'Please add a short subject line.';
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(next);
    if (next.name) nameRef.current?.focus();
    else if (next.email) emailRef.current?.focus();
    else if (next.subject) subjectRef.current?.focus();
    else if (next.message) messageRef.current?.focus();
    return Object.keys(next).length === 0;
  }

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    subject || 'Inquiry from Akinoritech Website',
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}\n`)}`;

  return (
    <>
      <PageMeta
        title="Contact — AKINORITECH"
        description="Contact Akinori Technologies. 784 Summer Palm Ct, Sanford, Florida, 32771. Phone: +1 469 999 6855. Email: hr@akinoritech.com."
      />

      {/* Masthead */}
      <section className="bg-[#061224] text-white pt-32 sm:pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#b9d9f6] mb-5">
            Let’s Connect
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.032em] leading-[1.06]">
            Contact Us
          </h1>
          <p className="mt-5 max-w-2xl text-[17.5px] text-[#cddae9]">
            We’d love to hear from you! Get in touch with our team.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#f4f6f9] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-10 lg:p-12 shadow-raised">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">
                Send us a Message
              </h2>
              <p className="mt-1.5 text-[15px] text-muted-foreground">
                We would love to hear from you!
              </p>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-2xl bg-[#f4f7fc] border border-border p-7 sm:p-8 text-center space-y-5"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0a4da2]/10 text-accent-cobalt">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      Message Prepared
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground max-w-md mx-auto">
                      Thank you, <strong className="text-foreground">{name}</strong>. Open your
                      email client below to send this directly to{' '}
                      <span className="font-medium text-accent-cobalt">{BRAND.email}</span>.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex h-11 touch-manipulation items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:bg-accent-cobalt transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open in Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="inline-flex h-11 touch-manipulation items-center rounded-full border border-border bg-white px-6 text-sm font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validate()) setSubmitted(true);
                  }}
                  className="mt-8 space-y-5"
                  noValidate
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Jordan Taylor…"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-xl border bg-[#fafbfd] px-4 py-3 text-base sm:text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt/30 transition-colors ${
                          errors.name
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-border focus:border-accent-cobalt'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2"
                      >
                        Your Email *
                      </label>
                      <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        spellCheck={false}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@company.com…"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-xl border bg-[#fafbfd] px-4 py-3 text-base sm:text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt/30 transition-colors ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-border focus:border-accent-cobalt'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      ref={subjectRef}
                      id="contact-subject"
                      name="subject"
                      type="text"
                      autoComplete="off"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                      }}
                      placeholder="Project inquiry or consulting topic…"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`w-full rounded-xl border bg-[#fafbfd] px-4 py-3 text-base sm:text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt/30 transition-colors ${
                        errors.subject
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-border focus:border-accent-cobalt'
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-2"
                    >
                      Your Message *
                    </label>
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder="Tell us about your project, challenge, or inquiry…"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full rounded-xl border bg-[#fafbfd] px-4 py-3 text-base sm:text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cobalt/30 transition-colors resize-none ${
                        errors.message
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-border focus:border-accent-cobalt'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-600 font-medium">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-muted-foreground">
                      Direct: <span className="font-mono-tech text-foreground">{BRAND.email}</span>
                    </div>
                    <SendButton
                      type="submit"
                      label="Submit"
                      sentLabel="Prepared"
                      onBeforeSend={validate}
                      onSent={() => setSubmitted(true)}
                    />
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct Contact & Privacy Map */}
          <Reveal delay={0.06} className="lg:col-span-5 min-w-0 space-y-6">
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-9 space-y-6 shadow-raised overflow-hidden">
              <h2 className="font-display text-2xl font-semibold text-foreground">Get in Touch</h2>

              <div className="divide-y divide-border border-y border-border">
                <div className="py-5">
                  <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    Our Location
                  </p>
                  <a
                    href={BRAND.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-2.5 text-[15px] font-medium text-foreground hover:text-accent-cobalt transition-colors leading-relaxed"
                  >
                    <MapPin className="h-4.5 w-4.5 text-accent-cobalt shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{BRAND.address}</span>
                  </a>
                </div>

                <div className="py-5">
                  <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                    Call Us On
                  </p>
                  <CopyEmail
                    email={BRAND.phone}
                    href={BRAND.phoneHref}
                    copiedText="Phone copied"
                    className="-ml-2 max-w-full"
                  />
                </div>

                <div className="py-5">
                  <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5">
                    Email us
                  </p>
                  <CopyEmail
                    email={BRAND.email}
                    href={BRAND.emailHref}
                    copiedText="Copied"
                    className="-ml-2 max-w-full"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-raised">
              {mapLoaded ? (
                <iframe
                  title="Akinori Technologies Office Location — Sanford, Florida"
                  src={BRAND.mapsEmbedUrl}
                  className="w-full h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="h-72 bg-[#061224] text-white flex flex-col items-center justify-center p-8 text-center ink-grid">
                  <MapPin className="h-6 w-6 text-[#b9d9f6] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">Sanford, Florida</p>
                  <p className="mt-1 text-xs text-white/60 max-w-xs leading-relaxed">
                    Google Maps is paused until you choose to load it.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="inline-flex h-11 items-center touch-manipulation rounded-full bg-white px-5 text-xs font-semibold text-[#061224] hover:bg-[#dcebfb] transition-colors cursor-pointer"
                    >
                      Accept &amp; Load Map
                    </button>
                    <a
                      href={BRAND.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-11 touch-manipulation items-center gap-1 rounded-full border border-white/25 px-5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
                    >
                      Open Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
