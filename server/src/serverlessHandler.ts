import { app } from './app.js';

/**
 * Vercel serverless handler for every /api/* route. Delegates to the same
 * Express app used locally, so validation, grading and rate limiting stay in
 * one place. Attempts and enquiries use the in-memory demo store, which
 * resets on cold starts; production needs Firestore or a KV store.
 */
export const config = { maxDuration: 30 };

export default function handler(req: any, res: any) {
  return app(req, res);
}
