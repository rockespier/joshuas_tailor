import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Order, OrderStatus } from '../models';

export const ORDER_STEPS: { status: OrderStatus; label: string; detail: string }[] = [
  { status: 'received', label: 'Received', detail: 'Checked in and inspected at the counter.' },
  { status: 'in-process', label: 'In progress', detail: 'Being cleaned or altered on the premises.' },
  { status: 'quality-check', label: 'Pressed & checked', detail: 'Pressed and given a final check.' },
  { status: 'ready', label: 'Ready for pickup', detail: 'Waiting for you at the counter.' },
  { status: 'picked-up', label: 'Picked up', detail: 'Collected. Thank you!' },
];

/** Demo orders for the prototype. F2: GET /api/orders/{number}. */
const MOCK_ORDERS: Order[] = [
  {
    number: 'JT-24817',
    items: ['Wedding gown hem', 'Bustle'],
    promisedFor: '2026-12-12',
    events: [
      { status: 'received', at: '2026-11-28T10:12:00' },
      { status: 'in-process', at: '2026-11-30T09:05:00' },
      { status: 'quality-check', at: '2026-12-06T15:40:00' },
      { status: 'ready', at: '2026-12-07T11:20:00' },
    ],
  },
  {
    number: 'JT-24790',
    items: ['Two-piece suit, dry clean', 'Jacket sleeves'],
    promisedFor: '2026-12-10',
    events: [
      { status: 'received', at: '2026-12-05T08:47:00' },
      { status: 'in-process', at: '2026-12-06T10:15:00' },
    ],
  },
  {
    number: 'JT-24702',
    items: ['Comforter', 'Shirts ×5'],
    promisedFor: '2026-12-03',
    events: [
      { status: 'received', at: '2026-11-29T13:02:00' },
      { status: 'in-process', at: '2026-11-30T08:30:00' },
      { status: 'quality-check', at: '2026-12-02T16:10:00' },
      { status: 'ready', at: '2026-12-02T16:45:00' },
      { status: 'picked-up', at: '2026-12-03T12:05:00' },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class OrderTrackingService {
  readonly demoNumbers = MOCK_ORDERS.map((o) => o.number);

  find(number: string): Observable<Order | null> {
    const normalized = number.trim().toUpperCase().replace(/^(JT)?-?/, 'JT-');
    return of(MOCK_ORDERS.find((o) => o.number === normalized) ?? null).pipe(delay(400));
  }
}
