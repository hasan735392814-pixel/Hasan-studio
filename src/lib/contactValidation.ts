import type { Dict } from '@/i18n/translations';
import type { InquiryType } from '@/types/content';

export interface ContactValues {
  name: string;
  email: string;
  topic: InquiryType;
  productSlug: string;
  message: string;
}

export type ContactErrors = Partial<Record<'name' | 'email' | 'topic' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactValues, errors: Dict['contact']['errors']): ContactErrors {
  const result: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) result.name = errors.required;
  else if (name.length > 120) result.name = errors.nameTooLong;

  if (!email) result.email = errors.required;
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) result.email = errors.invalidEmail;

  if (!values.topic) result.topic = errors.required;

  if (!message) result.message = errors.required;
  else if (message.length < 10) result.message = errors.messageTooShort;
  else if (message.length > 5000) result.message = errors.messageTooLong;

  return result;
}
