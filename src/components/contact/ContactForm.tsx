import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { products } from '@/data/products';
import { useLanguage } from '@/i18n/useLanguage';
import { supabase } from '@/lib/supabase';
import { submitContactMessage } from '@/lib/submitContactMessage';
import { validateContact, type ContactErrors, type ContactValues } from '@/lib/contactValidation';

import { INQUIRY_TYPES, type InquiryType } from '@/types/content';

const TOPICS = INQUIRY_TYPES;

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

interface ContactFormProps {
  defaultProductSlug?: string;
  defaultTopic?: string;
}

const inputBase =
  'w-full rounded-xl border bg-navy-900/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition focus:outline-none focus:ring-2 focus:ring-teal-300/20';
const inputOk = 'border-white/10 focus:border-teal-300/60';
const inputError = 'border-rose-400/60 focus:border-rose-400';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
      {message}
    </p>
  );
}

export function ContactForm({ defaultProductSlug = '', defaultTopic = 'general' }: ContactFormProps) {
  const { dict, lang } = useLanguage();
  const initialTopic = (TOPICS as readonly string[]).includes(defaultTopic) ? (defaultTopic as InquiryType) : 'general';
  const initialProduct = products.some((p) => p.slug === defaultProductSlug) ? defaultProductSlug : '';

  const [values, setValues] = useState<ContactValues>({
    name: '',
    email: '',
    topic: initialTopic,
    productSlug: initialProduct,
    message: '',
  });
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const notConfigured = !supabase;

  const update = (field: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field as keyof ContactErrors];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending' || notConfigured) return;

    const nextErrors = validateContact(values, dict.contact.errors);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (website) {
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      await submitContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        topic: values.topic,
        productSlug: values.productSlug,
        message: values.message.trim(),
        locale: lang,
      });
      setStatus('success');
      setValues((current) => ({ ...current, name: '', email: '', message: '' }));
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="glass-panel flex flex-col items-center gap-5 p-10 text-center" role="status">
        <CheckCircle2 className="h-12 w-12 text-emerald-300" aria-hidden="true" />
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white">{dict.contact.formSuccessTitle}</h3>
          <p className="text-sm leading-[1.5] text-slate-400">{dict.contact.formSuccessText}</p>
        </div>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-secondary btn-sm">
          {dict.contact.formSendAnother}
        </button>
      </div>
    );
  }

  const fieldClass = (field: keyof ContactErrors) => `${inputBase} ${errors[field] ? inputError : inputOk}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-panel space-y-6 p-6 sm:p-8" aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="text-lg font-bold text-white">
        {dict.contact.formTitle}
      </h2>

      {notConfigured && (
        <p className="rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm text-amber-100" role="status">
          {dict.contact.formNotConfigured}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-200">
            {dict.contact.formName}
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={fieldClass('name')}
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-200">
            {dict.contact.formEmail}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={fieldClass('email')}
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>

        <div>
          <label htmlFor="contact-topic" className="mb-2 block text-sm font-medium text-slate-200">
            {dict.contact.formTopic}
          </label>
          <select
            id="contact-topic"
            name="topic"
            value={values.topic}
            onChange={(e) => update('topic', e.target.value as InquiryType)}
            aria-invalid={Boolean(errors.topic)}
            className={fieldClass('topic')}
          >
            {TOPICS.map((topic) => (
              <option key={topic} value={topic} className="bg-navy-900">
                {dict.contact.topics[topic]}
              </option>
            ))}
          </select>
          <FieldError id="contact-topic-error" message={errors.topic} />
        </div>

        <div>
          <label htmlFor="contact-product" className="mb-2 block text-sm font-medium text-slate-200">
            {dict.contact.formProduct}
          </label>
          <select
            id="contact-product"
            name="product"
            value={values.productSlug}
            onChange={(e) => update('productSlug', e.target.value)}
            className={`${inputBase} ${inputOk}`}
          >
            <option value="" className="bg-navy-900">
              {dict.contact.formProductNone}
            </option>
            {products.map((product) => (
              <option key={product.slug} value={product.slug} className="bg-navy-900">
                {product.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-200">
          {dict.contact.formMessage}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${fieldClass('message')} resize-y`}
        />
        <FieldError id="contact-message-error" message={errors.message} />
      </div>

      <div className="sr-only" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      {status === 'error' && (
        <p className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-100" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {dict.contact.formError}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          disabled={notConfigured || status === 'sending'}
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {dict.contact.formSending}
            </>
          ) : (
            <>
              <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              {dict.contact.formSubmit}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
