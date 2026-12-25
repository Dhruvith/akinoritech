import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Mail, Paperclip, Send, X } from 'lucide-react';
import { BRAND } from '../data/siteData';

interface ApplicationModalProps {
  open: boolean;
  onClose: () => void;
  roleTitle: string;
  roleSubtitle: string;
}

export function ApplicationModal({
  open,
  onClose,
  roleTitle,
  roleSubtitle,
}: ApplicationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [resumeName, setResumeName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  function resetAndClose() {
    setSubmitted(false);
    setError('');
    onClose();
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  const mailtoSubject = encodeURIComponent(`Application: ${roleTitle} (${roleSubtitle})`);
  const mailtoBody = encodeURIComponent(
    `Hello Akinori Technologies Team,\n\nI would like to apply for the ${roleTitle} (${roleSubtitle}) position.\n\nName: ${name}\nEmail: ${email}\nLinkedIn / Portfolio: ${linkedin || 'N/A'}\nResume File: ${resumeName || 'Attached separately'}\n\nNote:\n${message || 'Looking forward to discussing this opportunity.'}\n`
  );

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-[#040C1B]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-7 sm:p-9 shadow-2xl border border-[#DCE4F0]"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close application modal"
              className="absolute top-6 right-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4F0] text-[#4B5D76] hover:text-[#07152B] hover:bg-[#F3F6FA] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#0A4DA2] mb-2">
              Career Application
            </p>
            <h3 id="apply-modal-title" className="font-display text-2xl font-bold text-[#07152B]">
              {roleTitle}
            </h3>
            <p className="text-sm text-[#4B5D76] mt-1">{roleSubtitle} · USA | Remote / Hybrid</p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-[#F3F8FE] border border-[#BFDBFE] p-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1B96E8]/15 text-[#0A4DA2]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold text-[#07152B]">
                    Application Ready to Send
                  </h4>
                  <p className="text-sm text-[#4B5D76] mt-1.5 leading-relaxed">
                    Thank you, <strong className="text-[#07152B]">{name}</strong>. Because this is a
                    static web experience, click below to send your pre-filled application directly
                    to <span className="font-medium text-[#0A4DA2]">{BRAND.email}</span> (and attach
                    your resume).
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={`mailto:${BRAND.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#07152B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0A4DA2] transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    Send via Email Client
                  </a>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="inline-flex items-center justify-center rounded-full border border-[#DCE4F0] px-5 py-3 text-sm font-medium text-[#07152B] hover:bg-white transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="app-name" className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D76] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="app-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F9FBFD] px-4 py-3 text-sm text-[#07152B] placeholder:text-[#8CA0B8] focus:bg-white focus:border-[#1B96E8] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="app-email" className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D76] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="app-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#DCE4F0] bg-[#F9FBFD] px-4 py-3 text-sm text-[#07152B] placeholder:text-[#8CA0B8] focus:bg-white focus:border-[#1B96E8] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="app-linkedin" className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D76] mb-1.5">
                    LinkedIn or Portfolio URL
                  </label>
                  <input
                    id="app-linkedin"
                    type="url"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full rounded-xl border border-[#DCE4F0] bg-[#F9FBFD] px-4 py-3 text-sm text-[#07152B] placeholder:text-[#8CA0B8] focus:bg-white focus:border-[#1B96E8] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="app-resume" className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D76] mb-1.5">
                    Resume (PDF / DOC)
                  </label>
                  <label
                    htmlFor="app-resume"
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#B8CBE0] bg-[#F3F6FA]/60 px-4 py-3 text-sm text-[#4B5D76] hover:border-[#1B96E8] hover:bg-[#EEF6FD] transition-colors"
                  >
                    <Paperclip className="h-4 w-4 text-[#0A4DA2] shrink-0" />
                    <span className="truncate">
                      {resumeName ? resumeName : 'Select resume file (attach when sending email)'}
                    </span>
                    <input
                      id="app-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) => setResumeName(e.target.files?.[0]?.name || '')}
                    />
                  </label>
                </div>

                <div>
                  <label htmlFor="app-message" className="block text-xs font-semibold uppercase tracking-wider text-[#4B5D76] mb-1.5">
                    Brief Introduction
                  </label>
                  <textarea
                    id="app-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Highlight your PLM platform experience and leadership background..."
                    className="w-full rounded-xl border border-[#DCE4F0] bg-[#F9FBFD] px-4 py-3 text-sm text-[#07152B] placeholder:text-[#8CA0B8] focus:bg-white focus:border-[#1B96E8] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
                  <p className="text-xs text-[#6B7E96]">
                    Direct email: <a href={BRAND.emailHref} className="text-[#0A4DA2] font-medium hover:underline">{BRAND.email}</a>
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#07152B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A4DA2] transition-colors cursor-pointer"
                  >
                    Continue Application
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
