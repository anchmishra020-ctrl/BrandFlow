import { getDeployStore, getStore } from '@netlify/blobs';

const MAX_BYTES = 20000;
const FIELDS = ['name', 'company', 'email', 'service', 'brief', 'budget', 'timeline'];
const OPTIONAL = new Set(['budget', 'timeline']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function reply(req, status, message) {
  const json = req.headers.get('accept')?.includes('application/json');
  const body = json
    ? JSON.stringify({ message })
    : `<!doctype html><title>BrandFlow enquiry</title><main><h1>${message}</h1><a href="/contact">Return to contact</a></main>`;
  return new Response(body, {
    status,
    headers: {
      'Content-Type': json ? 'application/json' : 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });
}

export default async (req, context) => {
  if (req.method !== 'POST') {
    return new Response(null, {
      status: 405,
      headers: {
        Allow: 'POST',
        'Cache-Control': 'no-store'
      }
    });
  }

  let rawBytes;
  try {
    rawBytes = await req.arrayBuffer();
  } catch {
    return reply(req, 400, 'Please check the required fields and try again.');
  }
  if (rawBytes.byteLength > MAX_BYTES) {
    return reply(req, 413, 'Please shorten your message and try again.');
  }

  const fields = new URLSearchParams(new TextDecoder().decode(rawBytes));
  const record = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString()
  };

  for (const key of FIELDS) {
    const value = (fields.get(key) || '').trim();
    const maxLen = key === 'brief' ? 4000 : 160;
    if ((!value && !OPTIONAL.has(key)) || value.length > maxLen) {
      return reply(req, 400, 'Please check the required fields and try again.');
    }
    record[key] = value;
  }

  if (!EMAIL_RE.test(record.email) || fields.get('privacy') !== 'on') {
    return reply(req, 400, 'Enter a valid email and acknowledge the privacy notice.');
  }

  try {
    const isProduction = context.deploy?.context === 'production';
    const store = isProduction ? getStore('enquiries') : getDeployStore('enquiries');
    await store.setJSON(record.id, { ...record, privacyAcknowledged: true });
  } catch (err) {
    console.error('Failed to persist enquiry to Netlify Blobs:', err);
    return reply(req, 503, 'Your enquiry could not be saved. Please try again.');
  }

  return reply(req, 201, 'Thank you. Your campaign enquiry has been received.');
};

export const config = {
  path: '/api/enquiry',
  method: ['POST'],
  rateLimit: {
    action: 'rate_limit',
    aggregateBy: 'ip',
    windowSize: 600,
    windowLimit: 5
  }
};
