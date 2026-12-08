import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SERVICES, TOUR_TIME_SLOTS } from '../data/mockData';
import { APP_CONFIG } from '../config';
import { useSubmitInquiryMutation } from '../hooks/useEstateQueries';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input, Select, Textarea } from '../components/atoms/Input';
import { FormField } from '../components/molecules/FormField';

const bookingSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Please enter your full name'),
    email: z.string().trim().email('Please enter a valid email address'),
    phone: z
      .string()
      .trim()
      .min(7, 'Please enter a valid phone number')
      .max(22, 'Phone number looks too long'),
    eventType: z.string().min(1, 'Please select an event type'),
    eventDate: z.string().min(1, 'Please select a preferred event date'),
    guestCount: z.coerce
      .number({ message: 'Enter estimated guest count' })
      .min(10, 'Minimum 10 guests')
      .max(250, 'Maximum estate capacity is 250 guests'),
    preferredContact: z.enum(['Email', 'Phone Call', 'Text Message']),
    message: z
      .string()
      .trim()
      .min(10, 'Please share a few details about your event vision'),
    scheduleTour: z.boolean().default(false),
    tourDate: z.string().optional(),
    tourTime: z.string().optional(),
    humanCheck: z
      .boolean()
      .refine((v) => v === true, 'Please confirm you are not a robot'),
    websiteTrap: z.string().max(0, 'Spam detected').optional().default(''),
  })
  .superRefine((data, ctx) => {
    if (data.scheduleTour && !data.tourDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['tourDate'],
        message: 'Please choose a preferred tour date',
      });
    }
  });

const EVENT_TYPE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Corporate Retreat / Workshop',
  'Anniversary / Milestone Party',
  'Other Special Event',
];

/**
 * Multi-step Booking & Inquiry Flow (most important feature):
 * Step 1: Name, Email, Phone
 * Step 2: Event Type, Event Date, Estimated Head Count
 * Step 3: Preferred Contact Method, Message/Ideas, Optional Venue Tour + Spam Protection
 */
export function BookingInquiryScreen({
  prefillDate,
  prefillService,
  inquiries,
  onSaveInquiry,
  onOpenCalendar,
  onToast,
}) {
  const [step, setStep] = useState(1);
  const [receipt, setReceipt] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const inquiryMutation = useSubmitInquiryMutation();
  const submitting = inquiryMutation.isPending;

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      eventType: prefillService || SERVICES[2].title,
      eventDate: prefillDate || '',
      guestCount: 80,
      preferredContact: 'Email',
      message: '',
      scheduleTour: false,
      tourDate: '',
      tourTime: TOUR_TIME_SLOTS[0],
      humanCheck: false,
      websiteTrap: '',
    },
  });

  useEffect(() => {
    if (prefillDate) setValue('eventDate', prefillDate, { shouldValidate: true });
  }, [prefillDate, setValue]);

  useEffect(() => {
    if (prefillService) setValue('eventType', prefillService, { shouldValidate: true });
  }, [prefillService, setValue]);

  const scheduleTour = watch('scheduleTour');
  const preferredContact = watch('preferredContact');
  const guestCount = watch('guestCount');

  const handleNextStep = async () => {
    const fieldsByStep = {
      1: ['fullName', 'email', 'phone'],
      2: ['eventType', 'eventDate', 'guestCount'],
    };
    const valid = await trigger(fieldsByStep[step]);
    if (valid) {
      setStep((s) => Math.min(3, s + 1));
    }
  };

  const onSubmit = async (values) => {
    setSubmitError('');
    try {
      const result = await inquiryMutation.mutateAsync(values);
      onSaveInquiry(result.inquiry);
      setReceipt(result);
      onToast('Inquiry sent! Custom quote coming within 48 hours.');
    } catch (err) {
      setSubmitError(err?.message || 'Unable to send inquiry right now.');
      onToast('Error sending inquiry. Please try again.', 'error');
    }
  };

  if (receipt) {
    const { inquiry, emails } = receipt;
    return (
      <div className="px-page-margin pt-4 pb-6 space-y-5 animate-fade-in">
        <div className="rounded-xl bg-surface p-6 shadow-card border border-border text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-primary/25 text-primary-dark mx-auto flex items-center justify-center">
            <span
              className="material-symbols-outlined text-[34px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              mark_email_read
            </span>
          </div>

          <Badge tone="sage">Reference {inquiry.id}</Badge>
          <h2 className="font-headline text-headline-lg text-primary-dark">
            Thank you, {inquiry.fullName}!
          </h2>
          <p className="text-body-md text-ink font-medium">
            {APP_CONFIG.booking.responsePromise}
          </p>
          <p className="text-body-sm text-muted">
            A confirmation email has been sent to <strong>{inquiry.email}</strong>, and Miss Annette has been notified at <strong>{APP_CONFIG.contact.email}</strong>.
          </p>
        </div>

        <div className="rounded-xl bg-surface p-4 shadow-soft border border-border/60 space-y-2.5">
          <h3 className="font-headline text-headline-sm text-primary-dark">
            Inquiry Summary
          </h3>
          <dl className="grid grid-cols-2 gap-y-2 text-body-sm">
            <dt className="text-muted">Event Type</dt>
            <dd className="text-ink font-medium text-right">{inquiry.eventType}</dd>
            <dt className="text-muted">Event Date</dt>
            <dd className="text-ink font-medium text-right">{inquiry.eventDate}</dd>
            <dt className="text-muted">Guest Count</dt>
            <dd className="text-ink font-medium text-right">{inquiry.guestCount} guests</dd>
            <dt className="text-muted">Preferred Contact</dt>
            <dd className="text-ink font-medium text-right">{inquiry.preferredContact}</dd>
            {inquiry.scheduleTour && (
              <>
                <dt className="text-muted">Requested Tour</dt>
                <dd className="text-primary-dark font-semibold text-right">
                  {inquiry.tourDate} · {inquiry.tourTime}
                </dd>
              </>
            )}
          </dl>
          <div className="pt-2 border-t border-border/60 text-[12px] text-muted">
            {emails.guestConfirmation.message}
          </div>
        </div>

        <Button
          className="w-full"
          variant="secondary"
          onClick={() => {
            setReceipt(null);
            setStep(1);
            reset();
          }}
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      {/* Intro & Progress Bar */}
      <div className="rounded-xl bg-surface p-4 shadow-card border border-border/50 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-label-sm uppercase tracking-wider text-gold font-semibold">
              Step {step} of 3
            </p>
            <h2 className="font-headline text-headline-md text-primary-dark">
              {step === 1 && 'Your Contact Details'}
              {step === 2 && 'Event Details & Date'}
              {step === 3 && 'Vision & Venue Tour'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenCalendar}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container text-primary-dark text-label-sm font-semibold hover:bg-border transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              calendar_month
            </span>
            <span>Dates</span>
          </button>
        </div>

        {/* 3-Step Progress Bar */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => idx < step && setStep(idx)}
              aria-label={`Step ${idx}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx <= step ? 'bg-primary-dark' : 'bg-surface-container'
              }`}
            />
          ))}
        </div>
        <p className="text-body-sm text-muted">
          {APP_CONFIG.booking.responsePromise}.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="websiteTrap">Leave this field empty</label>
          <input id="websiteTrap" type="text" tabIndex={-1} autoComplete="off" {...register('websiteTrap')} />
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="rounded-xl bg-surface p-4 shadow-card space-y-4 animate-fade-in">
            <FormField label="Full Name" required error={errors.fullName?.message}>
              <Input
                type="text"
                placeholder="e.g. Caroline Walker"
                {...register('fullName')}
              />
            </FormField>

            <FormField label="Email Address" required error={errors.email?.message}>
              <Input
                type="email"
                placeholder="caroline@example.com"
                {...register('email')}
              />
            </FormField>

            <FormField label="Phone Number" required error={errors.phone?.message}>
              <Input
                type="tel"
                placeholder="(864) 555-0192"
                {...register('phone')}
              />
            </FormField>

            <Button className="w-full" onClick={handleNextStep}>
              <span>Continue to Event Details</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="rounded-xl bg-surface p-4 shadow-card space-y-4 animate-fade-in">
            <FormField label="Event Type" required error={errors.eventType?.message}>
              <Select {...register('eventType')}>
                {EVENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
            </FormField>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="booking-event-date" className="text-label-md font-semibold text-ink">
                  Preferred Event Date <span className="text-rose">*</span>
                </label>
                <button
                  type="button"
                  onClick={onOpenCalendar}
                  className="text-label-sm text-primary-dark font-semibold hover:underline"
                >
                  Browse availability calendar
                </button>
              </div>
              <Input
                id="booking-event-date"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                invalid={Boolean(errors.eventDate)}
                {...register('eventDate')}
              />
              {errors.eventDate && (
                <p role="alert" className="text-body-sm text-rose mt-1">
                  {errors.eventDate.message}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="booking-guest-count" className="text-label-md font-semibold text-ink">
                  Estimated Head Count <span className="text-rose">*</span>
                </label>
                <span className="text-label-sm text-gold font-semibold">
                  {guestCount || 0} guests
                </span>
              </div>
              <Input
                id="booking-guest-count"
                type="number"
                min={10}
                max={250}
                invalid={Boolean(errors.guestCount)}
                {...register('guestCount')}
              />
              <div className="flex gap-2 mt-2">
                {[30, 75, 120, 180].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setValue('guestCount', num, { shouldValidate: true })}
                    aria-pressed={Number(guestCount) === num}
                    className={`flex-1 py-1.5 rounded-full text-label-sm font-medium border transition-colors ${
                      Number(guestCount) === num
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-bg text-muted border-border'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              {errors.guestCount && (
                <p role="alert" className="text-body-sm text-rose mt-1">
                  {errors.guestCount.message}
                </p>
              )}
            </div>

            <div className="flex gap-2.5 pt-1">
              <Button variant="secondary" className="w-1/3" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button className="flex-1" onClick={handleNextStep}>
                <span>Next: Preferences</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="rounded-xl bg-surface p-4 shadow-card space-y-4 animate-fade-in">
            <div>
              <span className="block text-label-md font-semibold text-ink mb-2">
                Preferred Contact Method <span className="text-rose">*</span>
              </span>
              <div className="grid grid-cols-3 gap-2" role="group" aria-label="Preferred contact method">
                {['Email', 'Phone Call', 'Text Message'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    aria-pressed={preferredContact === method}
                    onClick={() =>
                      setValue('preferredContact', method, { shouldValidate: true })
                    }
                    className={`py-2.5 px-2 rounded-md text-label-sm font-semibold border transition-colors ${
                      preferredContact === method
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-bg text-muted border-border'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <FormField label="Message & Event Ideas" required error={errors.message?.message}>
              <Textarea
                rows={4}
                placeholder="Tell Miss Annette about your vision—garden ceremony, pavilion dining, timeline, or special requests..."
                {...register('message')}
              />
            </FormField>

            {/* Optional Tour Scheduling */}
            <div className="p-3.5 rounded-lg bg-bg border border-border space-y-3">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <p className="text-label-md font-semibold text-ink">
                    Schedule a Venue Tour?
                  </p>
                  <p className="text-body-sm text-muted">
                    Walk the grounds with Miss Annette (45 min)
                  </p>
                </div>
                <input
                  type="checkbox"
                  {...register('scheduleTour')}
                  className="w-5 h-5 rounded accent-primary-dark"
                />
              </label>

              {scheduleTour && (
                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-border/70">
                  <div>
                    <label className="block text-label-sm text-muted mb-1">Tour Date</label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      {...register('tourDate')}
                      className="w-full h-10 px-2.5 rounded-md bg-surface border border-border text-body-sm text-ink"
                    />
                    {errors.tourDate && (
                      <p className="text-[11px] text-rose mt-1">{errors.tourDate.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-label-sm text-muted mb-1">Time Slot</label>
                    <select
                      {...register('tourTime')}
                      className="w-full h-10 px-2.5 rounded-md bg-surface border border-border text-body-sm text-ink"
                    >
                      {TOUR_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Spam Protection Human Verification */}
            <div className="p-3 rounded-lg bg-surface-container/60 border border-border">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('humanCheck')}
                  className="mt-0.5 w-4 h-4 rounded accent-primary-dark"
                />
                <span className="text-body-sm text-ink">
                  I confirm this is a real event inquiry for Boxwood Manor (protected by anti-spam verification).
                </span>
              </label>
              {errors.humanCheck && (
                <p className="text-body-sm text-rose mt-1">{errors.humanCheck.message}</p>
              )}
            </div>

            {submitError && (
              <p className="p-3 rounded-md bg-rose/10 text-rose text-body-sm font-medium">
                {submitError}
              </p>
            )}

            <div className="flex gap-2.5 pt-1">
              <Button variant="secondary" className="w-1/3" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button type="submit" className="flex-1" disabled={submitting}>
                {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
              </Button>
            </div>
          </div>
        )}
      </form>

      {/* Previous Inquiries Tracker */}
      {inquiries.length > 0 && (
        <section className="rounded-xl bg-surface p-4 shadow-soft border border-border/50 space-y-2.5">
          <h3 className="font-headline text-headline-sm text-primary-dark">
            Your Recent Inquiries ({inquiries.length})
          </h3>
          <div className="space-y-2">
            {inquiries.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-lg bg-bg flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-label-md font-semibold text-ink truncate">
                    {item.eventType} · {item.eventDate}
                  </p>
                  <p className="text-body-sm text-muted truncate">
                    {item.id} · {item.guestCount} guests
                  </p>
                </div>
                <Badge tone="primary">{item.status.split('·')[0]}</Badge>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
