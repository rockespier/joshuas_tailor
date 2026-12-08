import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BUSINESS } from '../../core/data/business';
import { Order } from '../../core/models';
import { ORDER_STEPS, OrderTrackingService } from '../../core/services/order-tracking.service';

@Component({
  selector: 'app-tracking',
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section track">
      <div class="wrap track__grid">
        <div>
          <p class="eyebrow">Track an order</p>
          <h1>Where’s my order?</h1>
          <p class="lede">Enter the number printed on your ticket. We also text you when it’s ready.</p>

          <form [formGroup]="form" (ngSubmit)="search()" class="search" novalidate>
            <div class="field">
              <label for="order">Order number</label>
              <div class="search__row">
                <input id="order" formControlName="number" placeholder="JT-24817" autocomplete="off" spellcheck="false"
                  [attr.aria-invalid]="state() === 'missing'" aria-describedby="order-help" />
                <button class="btn btn--brand" type="submit" [disabled]="state() === 'loading'">
                  {{ state() === 'loading' ? 'Checking…' : 'Track order' }}
                </button>
              </div>
              <small id="order-help" class="hint">Try a demo order:
                @for (n of tracking.demoNumbers; track n; let last = $last) {
                  <button type="button" class="demo" (click)="useDemo(n)">{{ n }}</button>@if (!last) {, }
                }
              </small>
            </div>
          </form>
          @if (state() === 'missing') {
            <p class="error" role="alert">We couldn’t find that order. Check the number on your ticket or call
              <a [href]="business.phoneHref">{{ business.phoneDisplay }}</a>.</p>
          }
        </div>

        <div aria-live="polite">
          @if (order(); as o) {
            <article class="order">
              <header class="order__head">
                <div>
                  <p class="order__num">{{ o.number }}</p>
                  <h2>{{ currentLabel() }}</h2>
                </div>
                <p class="order__promise">Promised for<br /><strong>{{ o.promisedFor | date: 'EEE, MMM d' }}</strong></p>
              </header>
              <p class="order__items">{{ o.items.join(' · ') }}</p>
              <ol class="timeline">
                @for (s of timeline(); track s.status) {
                  <li [class.is-done]="s.at" [class.is-current]="s.current">
                    <span class="dot" aria-hidden="true"></span>
                    <div>
                      <p class="t-label">{{ s.label }}</p>
                      <p class="t-detail">
                        @if (s.at) { {{ s.at | date: 'EEE, MMM d · h:mm a' }} } @else { {{ s.detail }} }
                      </p>
                    </div>
                  </li>
                }
              </ol>
            </article>
          } @else {
            <div class="placeholder">
              <p>Your order’s progress will show here: received, in progress, pressed and checked, ready for pickup.</p>
              <a class="link" routerLink="/book">Need to drop something off? Book a time <span class="arrow" aria-hidden="true">→</span></a>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .track { padding-top: clamp(40px, 6vw, 72px); }
    .track__grid { display: grid; grid-template-columns: 5fr 6fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
    h1 { font-size: clamp(2.25rem, 4.5vw, 3.5rem); margin-bottom: 16px; }
    .lede { margin-bottom: 32px; }
    .search__row { display: flex; gap: 8px; }
    .search__row .btn { flex: none; white-space: nowrap; }
    .search__row input { text-transform: uppercase; font-weight: 600; letter-spacing: .04em; }
    .hint { color: var(--muted); font-size: .875rem; }
    .demo { min-height: 32px; padding: 0 2px; border: 0; background: none; color: var(--ink); font: 600 .875rem/1 var(--font-text); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
    .error { margin-top: 16px; color: var(--danger); }
    .error a { color: inherit; font-weight: 600; }
    .order { padding: clamp(24px, 4vw, 40px); background: var(--paper); border: 1px solid var(--line); }
    .order__head { display: flex; justify-content: space-between; gap: 24px; margin-bottom: 12px; }
    .order__num { font-weight: 700; letter-spacing: .08em; color: var(--muted); margin-bottom: 4px; }
    .order__head h2 { font-size: 2rem; }
    .order__promise { text-align: right; color: var(--muted); font-size: .875rem; }
    .order__promise strong { color: var(--ink); font-size: 1rem; }
    .order__items { padding-bottom: 24px; margin-bottom: 24px; border-bottom: 1px solid var(--line); color: var(--muted); }
    .timeline { list-style: none; margin: 0; padding: 0; }
    .timeline li { position: relative; display: flex; gap: 16px; padding-bottom: 28px; }
    .timeline li:not(:last-child)::before { content: ''; position: absolute; left: 11px; top: 24px; bottom: 0; width: 2px; background: var(--line); }
    .timeline li.is-done:not(:last-child)::before { background: var(--ink); }
    .dot { flex: none; width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--line); background: var(--paper); }
    .is-done .dot { background: var(--ink); border-color: var(--ink); }
    .is-current .dot { background: var(--brand); border-color: var(--ink); box-shadow: 0 0 0 6px rgba(246, 201, 14, .3); }
    .t-label { font-weight: 600; }
    li:not(.is-done) .t-label { color: var(--muted); }
    .t-detail { color: var(--muted); font-size: .9375rem; }
    .placeholder { padding: 40px; background: var(--surface); }
    .placeholder p { font: 400 1.375rem/1.4 var(--font-display); margin-bottom: 16px; }
    @media (max-width: 900px) { .track__grid { grid-template-columns: 1fr; } }
    @media (max-width: 480px) { .search__row { flex-direction: column; } .order__head { flex-direction: column; } .order__promise { text-align: left; } }
  `,
})
export class Tracking implements OnInit {
  /** ?order=JT-24817 */
  readonly orderParam = input<string>(undefined, { alias: 'order' });

  protected readonly tracking = inject(OrderTrackingService);
  protected readonly business = BUSINESS;
  protected readonly form = inject(NonNullableFormBuilder).group({ number: ['', Validators.required] });
  protected readonly state = signal<'idle' | 'loading' | 'found' | 'missing'>('idle');
  protected readonly order = signal<Order | null>(null);

  protected readonly timeline = computed(() => {
    const o = this.order();
    if (!o) return [];
    const last = o.events[o.events.length - 1]?.status;
    return ORDER_STEPS.map((s) => ({
      ...s,
      at: o.events.find((e) => e.status === s.status)?.at ?? null,
      current: s.status === last,
    }));
  });
  protected readonly currentLabel = computed(() => this.timeline().find((s) => s.current)?.label ?? '');

  ngOnInit(): void {
    const n = this.orderParam();
    if (n) {
      this.form.setValue({ number: n });
      this.search();
    }
  }

  protected useDemo(n: string): void {
    this.form.setValue({ number: n });
    this.search();
  }

  protected search(): void {
    const n = this.form.getRawValue().number;
    if (!n.trim()) {
      this.state.set('missing');
      this.order.set(null);
      return;
    }
    this.state.set('loading');
    this.tracking.find(n).subscribe((o) => {
      this.order.set(o);
      this.state.set(o ? 'found' : 'missing');
    });
  }
}
