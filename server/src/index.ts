import { app } from './app.js';

const PORT = Number(process.env.PORT ?? 4000);

// Local development and standalone Node hosting entry point.
app.listen(PORT, () => {
  console.log(`dMAT Prep server (demo mode) listening on http://localhost:${PORT}`);
});
