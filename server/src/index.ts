import express from 'express';
import cors from 'cors';
import { enquiriesRouter } from './routes/enquiries.js';
import { mockRouter } from './routes/mock.js';

export const app = express();
const PORT = Number(process.env.PORT ?? 4000);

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

// Only listen when run directly (not when imported by tests).
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  app.listen(PORT, () => {
    console.log(`dMAT Prep server (demo mode) listening on http://localhost:${PORT}`);
  });
}
