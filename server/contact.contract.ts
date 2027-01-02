export const CONTACT_CATEGORIES = [
  'Start a project',
  'Technical support',
  'Partnership or collaboration',
  'General enquiry',
] as const;

export const CONTACT_LIMITS = {
  message: 1000,
  email: 254,
  turnstileToken: 2048,
  bodyBytes: 16 * 1024,
} as const;

export type ContactCategory = (typeof CONTACT_CATEGORIES)[number];

export interface ContactRequest {
  category: ContactCategory;
  message: string;
  email: string;
  turnstileToken: string;
}

export type ContactField = keyof ContactRequest | 'body';

export type ContactValidationResult =
  | { success: true; value: ContactRequest }
  | { success: false; field: ContactField };
