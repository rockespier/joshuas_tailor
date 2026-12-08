import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { OrderTrackingService } from './order-tracking.service';

describe('OrderTrackingService', () => {
  let service: OrderTrackingService;

  beforeEach(() => {
    service = TestBed.inject(OrderTrackingService);
  });

  it('finds an order regardless of case and missing prefix', async () => {
    expect((await firstValueFrom(service.find('jt-24817')))?.number).toBe('JT-24817');
    expect((await firstValueFrom(service.find('24790')))?.number).toBe('JT-24790');
  });

  it('returns null for an unknown order', async () => {
    expect(await firstValueFrom(service.find('JT-00000'))).toBeNull();
  });
});
