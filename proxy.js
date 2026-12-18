import { next } from '@vercel/functions';

// Password gate. The password is read from the SITE_PASSWORD environment
// variable (Vercel project settings), never stored in this repo.
export default function proxy(request) {
  const password = process.env.SITE_PASSWORD;

  // Fail closed: if no password is configured, serve nothing.
  if (!password) {
    return new Response('Site is not configured.', { status: 503 });
  }

  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    try {
      const decoded = atob(header.slice(6));
      const given = decoded.slice(decoded.indexOf(':') + 1);
      if (given === password) {
        return next();
      }
    } catch (e) {
      // fall through to the prompt
    }
  }

  return new Response('Password required.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="BNBuilders preview", charset="UTF-8"' },
  });
}
