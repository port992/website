import { describe, expect, it } from 'vitest';
import { validateContactRequest } from './contact.validator';

describe('validateContactRequest', () => {
  const validRequest = {
    category: 'Start a project',
    message: 'I would like to discuss a new project.',
    email: 'visitor@example.com',
    turnstileToken: 'test-token',
  };

  it('accepts a valid request', () => {
    expect(validateContactRequest(validRequest)).toEqual({
      success: true,
      value: validRequest,
    });
  });

  it.each([null, undefined, [], 'invalid'])(
    'rejects invalid request bodies: %s',
    body => {
      expect(validateContactRequest(body)).toEqual({
        success: false,
        field: 'body',
      });
    },
  );

  it('rejects an unsupported category', () => {
    expect(validateContactRequest({
      ...validRequest,
      category: 'Unknown',
    })).toEqual({
      success: false,
      field: 'category',
    });
  });

  it.each(['', '   ', 'a'.repeat(1001)])(
    'rejects invalid messages',
    message => {
      expect(validateContactRequest({
        ...validRequest,
        message,
      })).toEqual({
        success: false,
        field: 'message',
      });
    },
  );

  it.each([
    'invalid-email',
    'user@localhost',
    'user@@example.com',
    'user..name@example.com',
    'user@example.com\r\nBcc: other@example.com',
  ])('rejects invalid email addresses: %s', email => {
    expect(validateContactRequest({
      ...validRequest,
      email,
    })).toEqual({
      success: false,
      field: 'email',
    });
  });

  it('accepts email aliases', () => {
    expect(validateContactRequest({
      ...validRequest,
      email: 'visitor+testing@example.com',
    }).success).toBe(true);
  });

  it.each(['', '   ', 'a'.repeat(2049)])(
    'rejects invalid Turnstile tokens',
    turnstileToken => {
      expect(validateContactRequest({
        ...validRequest,
        turnstileToken,
      })).toEqual({
        success: false,
        field: 'turnstileToken',
      });
    },
  );

  it('normalizes message and email', () => {
    expect(validateContactRequest({
      ...validRequest,
      message: '  Hello  ',
      email: ' visitor@example.com ',
    })).toEqual({
      success: true,
      value: {
        ...validRequest,
        message: 'Hello',
      },
    });
  });

  it('ignores unexpected properties', () => {
    expect(validateContactRequest({
      ...validRequest,
      recipient: 'another@example.com',
    })).toEqual({
      success: true,
      value: validRequest,
    });
  });
});
