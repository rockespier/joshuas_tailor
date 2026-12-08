import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { BookingService } from './booking.service';

describe('BookingService', () => {
  let service: BookingService;

  beforeEach(() => {
    service = TestBed.inject(BookingService);
  });

  it('skips Sundays when listing bookable days', () => {
    // Saturday 2026-12-05 → next days start Monday 2026-12-07 (Sunday skipped)
    const days = service.upcomingDays(6, new Date(2026, 11, 5));
    expect(days[0].iso).toBe('2026-12-07');
    expect(days.map((d) => d.weekday)).not.toContain('Sun');
    expect(days).toHaveLength(6);
  });

  it('builds 30-minute slots inside weekday hours', () => {
    const slots = service.slotsFor('2026-12-07'); // Monday 08:30–17:00
    expect(slots[0]).toBe('08:30');
    expect(slots.at(-1)).toBe('16:30');
    expect(slots).toHaveLength(17);
  });

  it('ends Saturday slots 30 minutes before the 16:30 close', () => {
    expect(service.slotsFor('2026-12-12').at(-1)).toBe('16:00');
  });

  it('returns no slots on Sunday', () => {
    expect(service.slotsFor('2026-12-13')).toEqual([]);
  });

  it('returns a confirmation code for a request', async () => {
    const c = await firstValueFrom(
      service.create({
        categorySlug: 'bridal', serviceId: 'bustle', date: '2026-12-07', time: '10:00',
        name: 'Test Client', email: 'test@example.com', phone: '4015550100', notes: '',
      }),
    );
    expect(c.code).toMatch(/^JA-\d{6}$/);
  });
});
