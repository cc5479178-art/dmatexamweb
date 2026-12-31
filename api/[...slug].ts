// Vercel serverless catch-all for /api/*. The implementation lives in the
// server package so it can be tested like any other module.
export { config, default } from '../server/src/serverlessHandler.js';
