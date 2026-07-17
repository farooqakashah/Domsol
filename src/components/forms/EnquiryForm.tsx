'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams } from 'next/navigation';
import { enquirySchema, type EnquiryInput } from '@/lib/validation/enquiry-schema';
import { Button } from '@/components/ui/Button';
import { getTranslations } from '@/lib/i18n/translations';

export function EnquiryForm() {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale ?? 'en';
  const t = getTranslations(locale).common;
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryInput>({ resolver: zodResolver(enquirySchema) });

  async function onSubmit(data: EnquiryInput) {
    setStatus('submitting');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-card border border-sand-200 bg-sand-50 p-6 text-center">
        <p className="font-display text-lg text-ink-950">{t.messageSent}</p>
        <p className="mt-1 text-sm text-ink-700">{t.messageSentBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('company')} />

      <div>
        <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-ink-950">
          {t.fullName} *
        </label>
        <input
          id="fullName"
          className="w-full rounded-card border border-sand-200 px-4 py-3 text-sm focus:border-clay-500 focus:outline-none"
          {...register('fullName')}
        />
        {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink-950">
          {t.email} *
        </label>
        <input
          id="email"
          type="email"
          className="w-full rounded-card border border-sand-200 px-4 py-3 text-sm focus:border-clay-500 focus:outline-none"
          {...register('email')}
        />
        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium text-ink-950">
          {t.phone}
        </label>
        <input
          id="phone"
          className="w-full rounded-card border border-sand-200 px-4 py-3 text-sm focus:border-clay-500 focus:outline-none"
          {...register('phone')}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-ink-950">
          {t.message}
        </label>
        <textarea
          id="message"
          rows={4}
          className="w-full rounded-card border border-sand-200 px-4 py-3 text-sm focus:border-clay-500 focus:outline-none"
          {...register('message')}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      <Button type="submit" disabled={status === 'submitting'} className="w-full">
        {status === 'submitting' ? t.sending : t.sendEnquiry}
      </Button>

      {status === 'error' && <p className="text-sm text-red-600">{t.formError}</p>}

      <p className="text-xs text-ink-500">{t.formDisclaimer}</p>
    </form>
  );
}
