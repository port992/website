import { CONTACT_LIMITS } from './contact.contract';
import { validateContactRequest } from './contact.validator';

export async function handleContactRequest(
  request: Request,
): Promise<Response> {
  if (request.method !== 'POST') {
    return Response.json(
      { error: 'method_not_allowed' },
      {
        status: 405,
        headers: {
          Allow: 'POST',
          'Cache-Control': 'no-store',
        },
      },
    );
  }

  const contentType = request.headers
    .get('Content-Type')
    ?.split(';')[0]
    ?.trim()
    .toLowerCase();

  if (contentType !== 'application/json') {
    return jsonResponse(415, 'unsupported_media_type');
  }

  let payload: unknown;

  try {
    payload = await readBoundedJson(request);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return jsonResponse(413, 'payload_too_large');
    }

    return jsonResponse(400, 'invalid_request');
  }

  const validation = validateContactRequest(payload);

  if (!validation.success) {
    return Response.json(
      {
        error: 'invalid_request',
        field: validation.field,
      },
      {
        status: 400,
        headers: { 'Cache-Control': 'no-store' },
      },
    );
  }

  // Turnstile verification, rate limiting and EmailJS
  // will be introduced here in subsequent steps.

  return jsonResponse(501, 'contact_submission_not_enabled');
}

function jsonResponse(status: number, error: string): Response {
  return Response.json(
    { error },
    {
      status,
      headers: { 'Cache-Control': 'no-store' },
    },
  );
}

class PayloadTooLargeError extends Error {}

async function readBoundedJson(request: Request): Promise<unknown> {
  if (!request.body) {
    throw new Error('Missing request body');
  }

  const reader = request.body.getReader();
  const buffer = new Uint8Array(CONTACT_LIMITS.bodyBytes);

  let size = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      if (size + value.byteLength > buffer.byteLength) {
        await reader.cancel().catch(() => undefined);
        throw new PayloadTooLargeError();
      }

      buffer.set(value, size);
      size += value.byteLength;
    }

    const text = new TextDecoder('utf-8', { fatal: true })
      .decode(buffer.subarray(0, size));

    return JSON.parse(text);
  } finally {
    reader.releaseLock();
  }
}
