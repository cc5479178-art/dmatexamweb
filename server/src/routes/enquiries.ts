import { Router } from 'express';
import { z } from 'zod';

export const enquiriesRouter = Router();

// In-memory store, demo mode. Replace with Firestore before production.
const enquiries: Record<string, unknown>[] = [];

// Simple in-memory rate limit: 5 requests per 10 minutes per IP.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const enquirySchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(120).optional().or(z.literal('')),
    whatsapp: z.string().trim().regex(/^[0-9+\-\s]{8,15}$/, 'Invalid phone number').optional().or(z.literal('')),
    degree: z.string().trim().max(120).optional().default(''),
    intake: z.string().trim().max(60).optional().default(''),
    message: z.string().trim().max(2000).optional().default(''),
    consent: z.literal(true, { errorMap: () => ({ message: 'Consent is required' }) }),
  })
  .refine((d) => Boolean(d.email || d.whatsapp), { message: 'Provide an email or phone number' });

enquiriesRouter.post('/', (req, res) => {
  const ip = req.ip ?? 'unknown';
  if (rateLimited(ip)) {
    res.status(429).json({ error: 'Too many requests. Please try again later.' });
    return;
  }
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please check the form fields and try again.' });
    return;
  }
  enquiries.push({ ...parsed.data, receivedAt: new Date().toISOString() });
  res.status(201).json({ ok: true });
});
