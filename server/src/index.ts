import express from 'express';
import cors from 'cors';
import { diagnosticRouter } from './routes/diagnostic.js';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', mode: 'demo' });
});

app.use('/api/diagnostic', diagnosticRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`dMAT Prep server (demo mode) listening on http://localhost:${PORT}`);
});
