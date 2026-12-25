import { z } from 'zod';

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100),
  email: z.string().trim().email('Please enter a valid work email.').max(160),
  company: z.string().trim().min(2, 'Please enter your company name.').max(120),
  service: z.string().trim().min(1, 'Please select a service.').max(100),
  message: z.string().trim().min(10, 'Please share a brief message (10+ characters).').max(3000),
  // Honeypot spam trap — real visitors leave this blank.
  website: z.string().max(0).optional(),
  // Minimal timing guard (ms spent on form before submit).
  startedAt: z.number().optional(),
});

// Simple per-instance rate limit (pair with Upstash/Vercel WAF in production).
const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const history = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (history.length >= MAX_REQUESTS) return true;
  history.push(now);
  recent.set(ip, history);
  return false;
}

interface Req {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

interface Res {
  status: (code: number) => Res;
  json: (body: Record<string, unknown>) => void;
  setHeader: (k: string, v: string) => void;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req: Req, res: Res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes or email hr@akinoritech.com directly.',
    });
  }

  const parsed = ContactSchema.safeParse(
    typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body,
  );

  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Please check the form fields and try again.',
      issues: parsed.error.flatten().fieldErrors,
    });
  }

  const { name, email, company, service, message, website, startedAt } = parsed.data;

  // Quietly succeed for bots caught by honeypot or sub-1.5s submission.
  if (website && website.length > 0) {
    return res.status(200).json({ ok: true });
  }
  if (typeof startedAt === 'number' && Date.now() - startedAt < 1500) {
    return res.status(200).json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'hr@akinoritech.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'AKINORITECH Website <onboarding@resend.dev>';

  if (!apiKey) {
    return res.status(503).json({
      error: 'Email service is not configured yet. Please set RESEND_API_KEY or email hr@akinoritech.com.',
      code: 'NOT_CONFIGURED',
    });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[AKINORITECH] ${service} inquiry from ${name} (${company})`,
        text: [
          `Name: ${name}`,
          `Work Email: ${email}`,
          `Company: ${company}`,
          `Service: ${service}`,
          '',
          'Message:',
          message,
        ].join('\n'),
        html: `
          <div style="font-family:Inter,system-ui,sans-serif;color:#061224;line-height:1.6;">
            <h2 style="margin:0 0 12px;">New Inquiry — ${escapeHtml(service)}</h2>
            <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin:4px 0;"><strong>Work Email:</strong> ${escapeHtml(email)}</p>
            <p style="margin:4px 0;"><strong>Company:</strong> ${escapeHtml(company)}</p>
            <p style="margin:4px 0;"><strong>Service:</strong> ${escapeHtml(service)}</p>
            <hr style="border:none;border-top:1px solid #e1e7f0;margin:16px 0;" />
            <p style="white-space:pre-wrap;margin:0;">${escapeHtml(message)}</p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({
        error: 'Could not deliver your message right now. Please try again or email hr@akinoritech.com.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({
      error: 'Unexpected error sending your message. Please email hr@akinoritech.com directly.',
    });
  }
}
