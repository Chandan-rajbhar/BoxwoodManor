import React, { useState } from 'react';
import { useAvailabilityQuery } from '../hooks/useEstateQueries';
import { APP_CONFIG } from '../config';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';
import { ErrorFallback } from '../components/molecules/ErrorFallback';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Monthly Availability Calendar powered by TanStack Query caching & background refresh.
 * Tapping an available date pre-fills the booking form.
 */
export function AvailabilityCalendarScreen({ onSelectDateForBooking }) {
  const now = new Date();
  const [cursor, setCursor] = useState({
    year: now.getFullYear(),
    month: now.getMonth(),
  });
  const [pickedDate, setPickedDate] = useState('');

  const {
    data: availability = { bookedDates: [], heldDates: [] },
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAvailabilityQuery(cursor.year, cursor.month);

  const monthLabel = new Date(cursor.year, cursor.month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const firstDayOffset = new Date(cursor.year, cursor.month, 1).getDay();
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const todayIso = new Date().toISOString().split('T')[0];

  const prevMonth = () => {
    setCursor((c) =>
      c.month === 0 ? { year: c.year - 1, month: 11 } : { year: c.year, month: c.month - 1 }
    );
  };

  const nextMonth = () => {
    setCursor((c) =>
      c.month === 11 ? { year: c.year + 1, month: 0 } : { year: c.year, month: c.month + 1 }
    );
  };

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      <div className="rounded-xl bg-surface p-4 shadow-card border border-border/50 space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={prevMonth}
            aria-label="Previous month"
            className="w-9 h-9 rounded-full bg-bg text-ink flex items-center justify-center hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <div className="text-center">
            <h2 className="font-headline text-headline-md text-primary-dark">{monthLabel}</h2>
            {isFetching && !isLoading && (
              <p className="text-[10px] text-muted">Refreshing dates...</p>
            )}
          </div>
          <button
            type="button"
            onClick={nextMonth}
            aria-label="Next month"
            className="w-9 h-9 rounded-full bg-bg text-ink flex items-center justify-center hover:bg-surface-container"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-surface-container border border-border" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-secondary/70" />
            On Hold
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose/70" />
            Booked
          </span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-7 gap-1.5" aria-busy="true" aria-label="Loading calendar">
            {Array.from({ length: 35 }).map((_, i) => (
              <Skeleton key={i} className="h-10 rounded-md" />
            ))}
          </div>
        ) : isError ? (
          <ErrorFallback
            title="Could not load dates"
            message="Please check your connection and retry loading the calendar."
            onRetry={refetch}
          />
        ) : (
          <div className="space-y-1.5">
            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((w) => (
                <span key={w} className="text-[11px] font-semibold text-muted py-1">
                  {w}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5" role="grid" aria-label={monthLabel}>
              {Array.from({ length: firstDayOffset }).map((_, idx) => (
                <div key={`empty-${idx}`} />
              ))}

              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const dayNum = idx + 1;
                const iso = `${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}-${String(
                  dayNum
                ).padStart(2, '0')}`;
                const isPast = iso < todayIso;
                const isBooked = availability.bookedDates.includes(iso);
                const isHeld = availability.heldDates.includes(iso);
                const isPicked = pickedDate === iso;
                const disabled = isPast || isBooked;

                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={disabled}
                    onClick={() => setPickedDate(iso)}
                    aria-pressed={isPicked}
                    aria-label={`${iso} ${isBooked ? 'Booked' : isHeld ? 'On hold' : 'Available'}`}
                    className={`h-10 rounded-md text-label-md font-medium transition-all ${
                      isPicked
                        ? 'bg-primary-dark text-on-primary-dark font-bold shadow-soft scale-[1.03]'
                        : isBooked
                        ? 'bg-rose/20 text-rose line-through opacity-75 cursor-not-allowed'
                        : isPast
                        ? 'bg-bg/50 text-subtle opacity-50 cursor-not-allowed'
                        : isHeld
                        ? 'bg-secondary/35 text-on-secondary hover:bg-secondary/50'
                        : 'bg-surface-container/65 text-ink hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {pickedDate ? (
        <div className="rounded-xl bg-surface p-4 shadow-card border border-primary-dark/30 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-label-sm text-gold font-semibold">Selected Date</p>
              <p className="font-headline text-headline-md text-primary-dark">
                {new Date(`${pickedDate}T12:00:00`).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
            <span
              className="material-symbols-outlined text-[26px] text-primary-dark"
              aria-hidden="true"
            >
              event_available
            </span>
          </div>
          <Button className="w-full" onClick={() => onSelectDateForBooking(pickedDate)}>
            Book This Date
          </Button>
        </div>
      ) : (
        <div className="rounded-xl bg-surface-container/60 p-4 text-body-sm text-muted text-center">
          Tap any available date above to pre-fill your booking inquiry. {APP_CONFIG.disclaimer}
        </div>
      )}
    </div>
  );
}
