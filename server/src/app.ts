import express from 'express';
import cors from 'cors';
import { enquiriesRouter } from './routes/enquiries.js';
import { mockRouter } from './routes/mock.js';

/**
 * Express app shared by the local server (src/index.ts) and the Vercel
 * serverless catch-all (api/[...slug].ts). No listen side effects here.
 */
export const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', mode: 'demo' });
});

app.use('/api/enquiries', enquiriesRouter);
app.use('/api/mock', mockRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});
