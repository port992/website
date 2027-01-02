export interface TurnstileConfig {
  secretKey: string;
  expectedHostname: string;
  expectedAction: string;
}

export type TurnstileResult =
  | 'verified'
  | 'rejected'
  | 'unavailable';

const SITEVERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export async function verifyTurnstile(
  token: string,
  config: TurnstileConfig,
  fetcher: typeof fetch = fetch,
): Promise<TurnstileResult> {
  if (
    !config.secretKey ||
    !config.expectedHostname ||
    !config.expectedAction
  ) {
    return 'unavailable';
  }

  try {
    const response = await fetcher(SITEVERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: config.secretKey,
        response: token,
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return 'unavailable';
    }

    const payload: unknown = await response.json();

    if (typeof payload !== 'object' || payload === null) {
      return 'unavailable';
    }

    const result = payload as Record<string, unknown>;

    if (result['success'] === false) {
      const codes = result['error-codes'];

      if (
        Array.isArray(codes) &&
        codes.length > 0 &&
        codes.every(code =>
          [
            'missing-input-response',
            'invalid-input-response',
            'timeout-or-duplicate',
          ].includes(code),
        )
      ) {
        return 'rejected';
      }

      return 'unavailable';
    }

    if (result['success'] !== true) {
      return 'unavailable';
    }

    if (
      result['hostname'] !== config.expectedHostname ||
      result['action'] !== config.expectedAction
    ) {
      return 'rejected';
    }

    return 'verified';
  } catch {
    return 'unavailable';
  }
}
