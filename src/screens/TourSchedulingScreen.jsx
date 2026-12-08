import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TOUR_TIME_SLOTS } from '../data/mockData';
import { useScheduleTourMutation } from '../hooks/useEstateQueries';
import { APP_CONFIG } from '../config';
import { SafeImage } from '../components/ui/SafeImage';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input, Textarea } from '../components/atoms/Input';
import { FormField } from '../components/molecules/FormField';

const tourSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z.string().trim().min(7, 'Enter your phone number'),
  date: z.string().min(1, 'Pick a tour date'),
  timeSlot: z.string().min(1, 'Choose a time slot'),
  notes: z.string().optional(),
});

/**
 * Venue Tour Scheduling screen: pick date & time slot and confirm by email.
 */
export function TourSchedulingScreen({ onSaveTour, onToast }) {
  const [confirmed, setConfirmed] = useState(null);
  const tourMutation = useScheduleTourMutation();
  const submitting = tourMutation.isPending;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(tourSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      date: '',
      timeSlot: TOUR_TIME_SLOTS[0],
      notes: '',
    },
  });

  const selectedSlot = watch('timeSlot');

  const onSubmit = async (values) => {
    try {
      const res = await tourMutation.mutateAsync(values);
      onSaveTour(res.tour);
      setConfirmed(res);
      onToast('Venue tour scheduled! Email confirmation sent.');
    } catch {
      onToast('Could not schedule tour right now.', 'error');
    }
  };

  if (confirmed) {
    return (
      <div className="px-page-margin pt-4 pb-6 space-y-5 animate-fade-in">
        <div className="rounded-xl bg-surface p-6 shadow-card text-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-primary/25 text-primary-dark mx-auto flex items-center justify-center">
            <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
              event_available
            </span>
          </div>
          <Badge tone="sage">Tour ID · {confirmed.tour.id}</Badge>
          <h2 className="font-headline text-headline-lg text-primary-dark">
            Your Venue Tour is Confirmed!
          </h2>
          <p className="text-body-md text-ink">
            <strong>{confirmed.tour.date}</strong> at <strong>{confirmed.tour.timeSlot}</strong>
          </p>
          <p className="text-body-sm text-muted">
            Confirmation sent to <strong>{confirmed.tour.email}</strong>. Miss Annette &amp; Oliver look forward to welcoming you at {APP_CONFIG.address.full}.
          </p>
        </div>

        <Button
          className="w-full"
          variant="secondary"
          onClick={() => {
            setConfirmed(null);
            reset();
          }}
        >
          Schedule Another Tour
        </Button>
      </div>
    );
  }

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      <div className="rounded-xl overflow-hidden bg-surface shadow-card">
        <SafeImage
          src="/assets/images/gallery-garden-1.webp"
          alt="Boxwood Manor garden tour pathway"
          eager
          natural
          className="w-full"
        />
        <div className="p-4 space-y-1">
          <h2 className="font-headline text-headline-md text-primary-dark">
            Walk the 1790s Grounds
          </h2>
          <p className="text-body-sm text-muted">
            Tour the historic manor parlors, English boxwood gardens, pond, orchard, and open-air pavilion with Miss Annette (45 minutes).
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl bg-surface p-4 shadow-card space-y-4">
        <FormField label="Select Tour Date" required error={errors.date?.message}>
          <Input
            type="date"
            min={new Date().toISOString().split('T')[0]}
            {...register('date')}
          />
        </FormField>

        <div>
          <span className="block text-label-md font-semibold text-ink mb-2">
            Choose a Time Slot <span className="text-rose">*</span>
          </span>
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Tour time slot">
            {TOUR_TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                aria-pressed={selectedSlot === slot}
                onClick={() => setValue('timeSlot', slot, { shouldValidate: true })}
                className={`py-2 px-2 rounded-md text-label-sm font-semibold border transition-colors ${
                  selectedSlot === slot
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-bg text-muted border-border'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <FormField label="Your Name" required error={errors.name?.message}>
          <Input type="text" placeholder="Your full name" {...register('name')} />
        </FormField>

        <div className="grid grid-cols-1 gap-3">
          <FormField label="Email for Confirmation" required error={errors.email?.message}>
            <Input type="email" placeholder="you@example.com" {...register('email')} />
          </FormField>
          <FormField label="Phone Number" required error={errors.phone?.message}>
            <Input type="tel" placeholder="(864) 555-0192" {...register('phone')} />
          </FormField>
        </div>

        <FormField label="Notes (Optional)">
          <Textarea
            rows={2}
            placeholder="Event type, guest count, or questions for your walk-through..."
            {...register('notes')}
          />
        </FormField>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Confirming Tour...' : 'Confirm Venue Tour'}
        </Button>
      </form>
    </div>
  );
}
