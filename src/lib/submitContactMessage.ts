import { supabase } from '@/lib/supabase';
import type { Locale, InquiryType } from '@/types/content';

export interface ContactSubmission {
  name: string;
  email: string;
  topic: InquiryType;
  productSlug: string;
  message: string;
  locale: Locale;
}

export async function submitContactMessage(input: ContactSubmission): Promise<void> {
  if (!supabase) {
    throw new Error('Contact backend is not configured');
  }

  const { error } = await supabase.from('contact_messages').insert({
    name: input.name,
    email: input.email,
    topic: input.topic,
    product_slug: input.productSlug || null,
    message: input.message,
    locale: input.locale,
  });

  if (error) {
    throw new Error(error.message);
  }
}
