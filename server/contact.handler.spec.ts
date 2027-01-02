import { describe, expect, it } from 'vitest';
import { handleContactRequest } from './contact.handler';

describe('handleContactRequest', () => {
  const url = 'http://localhost/api/contact';

  const validPayload = {
    category: 'Start a project',
    message: 'Hello, Port992!',
    email: 'visitor@example.com',
    turnstileToken: 'test-token',
  };

  function post(body: string, contentType = 'application/json') {
    return new Request(url, {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body,
    });
  }

  it('rejects unsupported HTTP methods', async () => {
    const response = await handleContactRequest(new Request(url));

    expect(response.status).toBe(405);
    expect(response.headers.get('Allow')).toBe('POST');
  });

  it('rejects unsupported content types', async () => {
    const response = await handleContactRequest(
      post('Hello', 'text/plain'),
    );

    expect(response.status).toBe(415);
  });

  it('rejects malformed JSON', async () => {
    const response = await handleContactRequest(
      post('{invalid'),
    );

    expect(response.status).toBe(400);
  });

  it('rejects oversized payloads', async () => {
    const response = await handleContactRequest(
      post(JSON.stringify({ message: 'a'.repeat(17000) })),
    );

    expect(response.status).toBe(413);
  });

  it('rejects invalid contact data', async () => {
    const response = await handleContactRequest(
      post(JSON.stringify({
        ...validPayload,
        email: 'invalid-email',
      })),
    );

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: 'invalid_request',
      field: 'email',
    });
  });

  it('accepts a valid payload but keeps submission disabled', async () => {
    const response = await handleContactRequest(
      post(JSON.stringify(validPayload)),
    );

    expect(response.status).toBe(501);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(await response.json()).toEqual({
      error: 'contact_submission_not_enabled',
    });
  });
});
