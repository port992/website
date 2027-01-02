import {
  CONTACT_CATEGORIES,
  CONTACT_LIMITS,
  ContactCategory,
  ContactField,
  ContactValidationResult,
} from './contact.contract';

export function validateContactRequest(
  input: unknown,
): ContactValidationResult {
  if (
    typeof input !== 'object' ||
    input === null ||
    Array.isArray(input)
  ) {
    return invalid('body');
  }

  const { category, message, email, turnstileToken } =
    input as Record<string, unknown>;

  if (!isContactCategory(category)) {
    return invalid('category');
  }

  if (
    typeof message !== 'string' ||
    message.trim().length === 0 ||
    message.length > CONTACT_LIMITS.message
  ) {
    return invalid('message');
  }

  if (
    typeof email !== 'string' ||
    email.length > CONTACT_LIMITS.email ||
    /[\r\n]/.test(email) ||
    !isValidEmail(email.trim())
  ) {
    return invalid('email');
  }

  if (
    typeof turnstileToken !== 'string' ||
    turnstileToken.length === 0 ||
    turnstileToken.length > CONTACT_LIMITS.turnstileToken ||
    /\s/.test(turnstileToken)
  ) {
    return invalid('turnstileToken');
  }

  return {
    success: true,
    value: {
      category,
      message: message.trim(),
      email: email.trim(),
      turnstileToken,
    },
  };
}

function invalid(field: ContactField): ContactValidationResult {
  return { success: false, field };
}

function isContactCategory(
  value: unknown,
): value is ContactCategory {
  return CONTACT_CATEGORIES.some(category => category === value);
}

function isValidEmail(email: string): boolean {
  const parts = email.split('@');

  if (parts.length !== 2) return false;

  const [local, domain] = parts;

  if (
    local.length === 0 ||
    local.length > 64 ||
    local.startsWith('.') ||
    local.endsWith('.') ||
    local.includes('..') ||
    !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)
  ) {
    return false;
  }

  const labels = domain.split('.');

  return (
    labels.length >= 2 &&
    labels.every(label =>
      /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label),
    )
  );
}
