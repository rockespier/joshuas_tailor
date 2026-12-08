import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { formatTime } from '../../core/data/business';
import { BookingConfirmation } from '../../core/models';
import { BookingService } from '../../core/services/booking.service';
import { CatalogService } from '../../core/services/catalog.service';

type Step = 1 | 2 | 3;

@Component({
  selector: 'app-booking',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './booking.html',
  styleUrl: './booking.scss',
})
export class Booking implements OnInit {
  /** Query params (?service=bridal&item=bustle), bound by the router. */
  readonly service = input<string>();
  readonly item = input<string>();

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly bookingService = inject(BookingService);
  protected readonly catalog = inject(CatalogService);

  protected readonly steps = ['Service', 'Date & time', 'Your details'];
  protected readonly step = signal<Step>(1);
  protected readonly sending = signal(false);
  protected readonly confirmation = signal<BookingConfirmation | null>(null);
  protected readonly days = this.bookingService.upcomingDays(12);
  protected readonly fmt = formatTime;

  protected readonly form = this.fb.group({
    categorySlug: ['', Validators.required],
    serviceId: [''],
    date: ['', Validators.required],
    time: ['', Validators.required],
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9()+\-.\s]{10,}$/)]],
    notes: [''],
  });

  private readonly value = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });
  protected readonly category = computed(() => this.catalog.bySlug(this.value().categorySlug ?? ''));
  protected readonly slots = computed(() => {
    const date = this.value().date;
    return date ? this.bookingService.slotsFor(date) : [];
  });
  protected readonly summary = computed(() => {
    const v = this.value();
    const cat = this.category();
    const svc = cat?.services.find((s) => s.id === v.serviceId);
    const day = this.days.find((d) => d.iso === v.date);
    return {
      service: cat ? (svc ? `${cat.name} · ${svc.name}` : cat.name) : null,
      when: day && v.time ? `${day.weekday} ${day.month} ${day.dayOfMonth}, ${formatTime(v.time)}` : null,
    };
  });

  ngOnInit(): void {
    const slug = this.service();
    if (slug && this.catalog.bySlug(slug)) {
      this.form.patchValue({ categorySlug: slug, serviceId: this.item() ?? '' });
    }
  }

  protected pickCategory(slug: string): void {
    this.form.patchValue({ categorySlug: slug, serviceId: '' });
  }

  protected pickDate(iso: string): void {
    this.form.patchValue({ date: iso, time: '' });
  }

  protected next(): void {
    const s = this.step();
    if (s === 1 && this.form.controls.categorySlug.invalid) {
      this.form.controls.categorySlug.markAsTouched();
      return;
    }
    if (s === 2 && (this.form.controls.date.invalid || this.form.controls.time.invalid)) {
      this.form.controls.date.markAsTouched();
      this.form.controls.time.markAsTouched();
      return;
    }
    if (s < 3) this.step.set((s + 1) as Step);
  }

  protected back(): void {
    const s = this.step();
    if (s > 1) this.step.set((s - 1) as Step);
  }

  protected goTo(s: Step): void {
    if (s < this.step()) this.step.set(s);
  }

  protected invalid(name: 'name' | 'email' | 'phone'): boolean {
    const c = this.form.controls[name];
    return c.invalid && c.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    const v = this.form.getRawValue();
    this.bookingService.create({ ...v, serviceId: v.serviceId || null }).subscribe((c) => {
      this.sending.set(false);
      this.confirmation.set(c);
      window.scrollTo({ top: 0 });
    });
  }

  protected restart(): void {
    this.form.reset();
    this.confirmation.set(null);
    this.step.set(1);
  }
}
