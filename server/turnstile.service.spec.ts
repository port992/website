import { describe, expect, it, vi } from 'vitest';
import { verifyTurnstile } from './turnstile.service';

describe('verifyTurnstile', () => {
  const config = {
    secretKey: 'fake-secret',
    expectedHostname: 'port992.net',
    expectedAction: 'contact',
  };

  const validResponse = {
    success: true,
    hostname: 'port992.net',
    action: 'contact',
  };

  it('accepts a verified token', async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValue(Response.json(validResponse));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('verified');

    expect(fetcher).toHaveBeenCalledOnce();
  });

  it.each([
    'invalid-input-response',
    'timeout-or-duplicate',
  ])('rejects invalid tokens: %s', async code => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValue(Response.json({
        success: false,
        'error-codes': [code],
      }));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('rejected');
  });

  it('rejects an unexpected hostname', async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValue(Response.json({
        ...validResponse,
        hostname: 'another.example.com',
      }));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('rejected');
  });

  it('rejects an unexpected action', async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValue(Response.json({
        ...validResponse,
        action: 'login',
      }));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('rejected');
  });

  it('handles network failures', async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockRejectedValue(new Error('Network failure'));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('unavailable');
  });

  it('handles upstream HTTP errors', async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValue(new Response(null, { status: 503 }));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('unavailable');
  });

  it('handles invalid secret configuration', async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValue(Response.json({
        success: false,
        'error-codes': ['invalid-input-secret'],
      }));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('unavailable');
  });

  it('handles malformed verification responses', async () => {
    const fetcher = vi.fn<typeof fetch>()
      .mockResolvedValue(Response.json({ unexpected: true }));

    expect(
      await verifyTurnstile('test-token', config, fetcher),
    ).toBe('unavailable');
  });

  it('does not make requests without a secret', async () => {
    const fetcher = vi.fn<typeof fetch>();

    expect(
      await verifyTurnstile(
        'test-token',
        { ...config, secretKey: '' },
        fetcher,
      ),
    ).toBe('unavailable');

    expect(fetcher).not.toHaveBeenCalled();
  });
});
