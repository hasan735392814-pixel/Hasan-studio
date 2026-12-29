import { MessageCircle } from 'lucide-react';
import { whatsappUrlWithMessage } from '@/data/site';
import { useLanguage } from '@/i18n/useLanguage';

interface WhatsAppButtonProps {
  className?: string;
}

export function WhatsAppButton({ className = '' }: WhatsAppButtonProps) {
  const { lang, dict } = useLanguage();
  const href = whatsappUrlWithMessage(lang);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.contact.whatsappAria}
      className={`inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#073b06] shadow-lg shadow-[#25D366]/20 transition duration-300 hover:bg-[#1ebe57] hover:shadow-[#25D366]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {dict.contact.whatsappButton}
    </a>
  );
}
