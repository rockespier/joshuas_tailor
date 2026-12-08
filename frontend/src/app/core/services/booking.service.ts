import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { HOURS } from '../data/business';
import { BookingConfirmation, BookingRequest } from '../models';

const SLOT_MINUTES = 30;

export interface BookableDay {
  iso: string;
  weekday: string;
  dayOfMonth: number;
  month: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  /** Open days from tomorrow, skipping closed days. */
  upcomingDays(count = 12, from = new Date()): BookableDay[] {
    const days: BookableDay[] = [];
    const cursor = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
    while (days.length < count) {
      const hours = HOURS.find((h) => h.day === cursor.getDay());
      if (hours?.open) {
        days.push({
          iso: toIsoDate(cursor),
          weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
          dayOfMonth: cursor.getDate(),
          month: cursor.toLocaleDateString('en-US', { month: 'short' }),
        });
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return days;
  }

  /** 30-minute slots inside opening hours; the last one starts 30 min before closing. */
  slotsFor(isoDate: string): string[] {
    const [y, m, d] = isoDate.split('-').map(Number);
    const hours = HOURS.find((h) => h.day === new Date(y, m - 1, d).getDay());
    if (!hours?.open || !hours.close) return [];
    const start = toMinutes(hours.open);
    const end = toMinutes(hours.close) - SLOT_MINUTES;
    const slots: string[] = [];
    for (let t = start; t <= end; t += SLOT_MINUTES) slots.push(fromMinutes(t));
    return slots;
  }

  /** Mock submit. F1: POST /api/appointments. */
  create(request: BookingRequest): Observable<BookingConfirmation> {
    const code = 'JA-' + Math.floor(100000 + Math.random() * 900000);
    return of({ code, request }).pipe(delay(600));
  }
}

function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}
function fromMinutes(t: number): string {
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}
