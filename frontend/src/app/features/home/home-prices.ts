import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PricedService } from '../../core/models';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  selector: 'app-home-prices',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="prices" class="section" aria-labelledby="prices-title">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow">Prices</p>
            <h2 id="prices-title">Know the price before you drop it off</h2>
          </div>
          <p>Pick a service to see what’s included and where the price starts. Final price is confirmed at the counter.</p>
        </div>

        <div class="cats" role="group" aria-label="Service category">
          @for (c of catalog.categories; track c.slug) {
            <button type="button" class="cat" [attr.aria-pressed]="c.slug === categorySlug()" (click)="selectCategory(c.slug)">
              {{ c.name }}
            </button>
          }
        </div>

        <div class="explorer">
          <ul class="list" aria-label="Services in {{ category().name }}">
            @for (s of category().services; track s.id) {
              <li>
                <button type="button" class="row" [attr.aria-pressed]="s.id === selected().id" (click)="serviceId.set(s.id)">
                  <span class="row__name">{{ s.name }}</span>
                  <span class="row__price">{{ priceLabel(s) }}</span>
                </button>
              </li>
            }
          </ul>

          <article class="detail" aria-live="polite">
            <p class="detail__cat">{{ category().name }}</p>
            <h3 class="detail__name">{{ selected().name }}</h3>
            <p class="detail__price">
              @if (selected().fromPrice > 0) {
                <span class="from">from</span> \${{ selected().fromPrice }}@if (selected().unit) {<span class="unit"> / {{ selected().unit }}</span>}
              } @else {
                Free
              }
            </p>
            <ul class="detail__features">
              @for (f of selected().features; track f) {
                <li>{{ f }}</li>
              }
            </ul>
            <p class="detail__turn"><strong>Ready in</strong> {{ selected().turnaround }}</p>
            <div class="detail__actions">
              <a class="btn btn--brand" routerLink="/book" [queryParams]="{ service: category().slug, item: selected().id }">Book this service</a>
              <a class="link" [routerLink]="['/services', category().slug]">All {{ category().name.toLowerCase() }} <span class="arrow" aria-hidden="true">→</span></a>
            </div>
          </article>
        </div>
        <p class="note" data-assumed>Prices shown are illustrative for this proposal and will be replaced with Joshua’s price list.</p>
      </div>
    </section>
  `,
  styles: `
    .cats { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
    .cat { min-height: 44px; padding: 10px 18px; border: 1.5px solid var(--line); border-radius: 999px; background: transparent; color: var(--ink); font: 600 .9375rem/1 var(--font-text); cursor: pointer; transition: border-color 160ms var(--ease), background 160ms var(--ease); }
    .cat:hover { border-color: var(--ink); }
    .cat[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: var(--paper); }
    .explorer { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start; }
    .list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
    .row { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 16px; min-height: 64px; padding: 12px 16px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--ink); font: 500 1.0625rem/1.3 var(--font-text); text-align: left; cursor: pointer; transition: background 160ms var(--ease), padding 160ms var(--ease); }
    .row:hover { background: var(--surface); }
    .row[aria-pressed='true'] { background: var(--brand); padding-left: 24px; }
    .row__price { font-variant-numeric: tabular-nums; color: var(--muted); white-space: nowrap; }
    .row[aria-pressed='true'] .row__price { color: var(--ink); font-weight: 700; }
    .detail { position: sticky; top: calc(var(--header-h) + 24px); padding: clamp(28px, 4vw, 48px); background: var(--ink); color: var(--paper); }
    .detail__cat { font-size: .8125rem; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--brand); margin-bottom: 12px; }
    .detail__name { font: 400 2rem/1.1 var(--font-display); margin-bottom: 16px; }
    .detail__price { font: 400 3.5rem/1 var(--font-display); margin-bottom: 28px; font-variant-numeric: tabular-nums; }
    .from, .unit { font: 500 1rem/1 var(--font-text); color: #cfc9bf; }
    .detail__features { list-style: none; margin: 0 0 24px; padding: 0; display: grid; gap: 10px; }
    .detail__features li { position: relative; padding-left: 28px; }
    .detail__features li::before { content: ''; position: absolute; left: 0; top: .6em; width: 14px; height: 8px; border-left: 2px solid var(--brand); border-bottom: 2px solid var(--brand); transform: translateY(-50%) rotate(-45deg); }
    .detail__turn { color: #cfc9bf; margin-bottom: 32px; padding-top: 20px; border-top: 1px solid #3a3733; }
    .detail__turn strong { color: var(--paper); margin-right: 6px; }
    .detail__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; }
    .detail .link { color: var(--paper); }
    .note { margin-top: 24px; font-size: .875rem; color: var(--muted); }
    @media (max-width: 900px) { .explorer { grid-template-columns: 1fr; } .detail { position: static; } }
  `,
})
export class HomePrices {
  protected readonly catalog = inject(CatalogService);
  protected readonly categorySlug = signal(this.catalog.categories[0].slug);
  protected readonly serviceId = signal(this.catalog.categories[0].services[0].id);
  protected readonly category = computed(() => this.catalog.bySlug(this.categorySlug())!);
  protected readonly selected = computed(
    () => this.category().services.find((s) => s.id === this.serviceId()) ?? this.category().services[0],
  );

  protected selectCategory(slug: string): void {
    this.categorySlug.set(slug);
    this.serviceId.set(this.catalog.bySlug(slug)!.services[0].id);
  }

  protected priceLabel(s: PricedService): string {
    if (s.fromPrice === 0) return 'Free';
    return `from $${s.fromPrice}${s.unit ? ' / ' + s.unit : ''}`;
  }
}
