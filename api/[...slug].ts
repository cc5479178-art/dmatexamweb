// Vercel serverless catch-all for /api/*. The implementation lives in the
// server package so it can be tested like any other module.
import handler, { config } from '../server/src/serverlessHandler.js';

export { config };
export default handler;
