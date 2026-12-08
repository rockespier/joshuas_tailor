import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  selector: 'app-service-detail',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (category(); as c) {
      <section class="section detail">
        <div class="wrap">
          <nav class="crumbs" aria-label="Breadcrumb"><a routerLink="/">Home</a> / <a routerLink="/" fragment="services">Services</a> / <span aria-current="page">{{ c.name }}</span></nav>
          <div class="detail__grid">
            <div>
              <p class="eyebrow">Joshua’s services</p>
              <h1>{{ c.name }}</h1>
              <p class="lede">{{ c.description }}</p>
              <div class="actions">
                <a class="btn btn--brand" routerLink="/book" [queryParams]="{ service: c.slug }">Book {{ c.name.toLowerCase() }}</a>
              </div>
            </div>
            <div class="frame detail__img">
              <img [src]="c.photo.src" [attr.srcset]="c.photo.srcset" sizes="(max-width: 900px) 100vw, 50vw"
                [width]="c.photo.width" [height]="c.photo.height" [alt]="c.photo.alt" fetchpriority="high" />
            </div>
          </div>

          <h2 class="list-title">Services and prices</h2>
          <ul class="rows">
            @for (s of c.services; track s.id) {
              <li>
                <div class="rows__main">
                  <h3>{{ s.name }}</h3>
                  <p>{{ s.features.join(' · ') }}</p>
                </div>
                <p class="rows__turn">{{ s.turnaround }}</p>
                <p class="rows__price">{{ s.fromPrice ? 'from $' + s.fromPrice + (s.unit ? ' / ' + s.unit : '') : 'Free' }}</p>
                <a class="link" routerLink="/book" [queryParams]="{ service: c.slug, item: s.id }" [attr.aria-label]="'Book ' + s.name">Book <span class="arrow" aria-hidden="true">→</span></a>
              </li>
            }
          </ul>
          <p class="note">Prices shown are illustrative for this proposal.</p>

          <h2 class="list-title">Other services</h2>
          <ul class="others">
            @for (o of others(); track o.slug) {
              <li><a class="link" [routerLink]="['/services', o.slug]">{{ o.name }} <span class="arrow" aria-hidden="true">→</span></a></li>
            }
          </ul>
        </div>
      </section>
    } @else {
      <section class="section"><div class="wrap">
        <h1>Service not found</h1>
        <p class="lede">That page doesn’t exist. <a routerLink="/" fragment="services">See all services</a>.</p>
      </div></section>
    }
  `,
  styles: `
    .detail { padding-top: 32px; }
    .crumbs { margin-bottom: 32px; font-size: .875rem; color: var(--muted); }
    .crumbs a { color: var(--muted); }
    .detail__grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 5vw, 72px); align-items: center; margin-bottom: clamp(64px, 8vw, 104px); }
    h1 { margin-bottom: 20px; }
    .lede { margin-bottom: 32px; max-width: 46ch; }
    .detail__img { aspect-ratio: 4 / 3; }
    .list-title { font-size: 2rem; margin-bottom: 24px; }
    .rows { list-style: none; margin: 0 0 16px; padding: 0; border-top: 1px solid var(--ink); }
    .rows li { display: grid; grid-template-columns: 1fr 140px 140px 80px; gap: 24px; align-items: center; padding: 20px 0; border-bottom: 1px solid var(--line); }
    .rows h3 { margin-bottom: 4px; }
    .rows__main p, .rows__turn { color: var(--muted); }
    .rows__price { font-weight: 700; font-variant-numeric: tabular-nums; text-align: right; }
    .note { font-size: .875rem; color: var(--muted); margin-bottom: 72px; }
    .others { display: flex; flex-wrap: wrap; gap: 8px 32px; list-style: none; margin: 0; padding: 0; }
    @media (max-width: 900px) {
      .detail__grid { grid-template-columns: 1fr; }
      .detail__img { order: -1; }
      .rows li { grid-template-columns: 1fr auto; gap: 4px 16px; }
      .rows__main { grid-column: 1 / -1; }
      .rows__price { text-align: left; }
    }
  `,
})
export class ServiceDetail {
  readonly slug = input.required<string>();
  private readonly catalog = inject(CatalogService);
  protected readonly category = computed(() => this.catalog.bySlug(this.slug()));
  protected readonly others = computed(() => this.catalog.categories.filter((c) => c.slug !== this.slug()));

  constructor() {
    const title = inject(Title);
    effect(() => {
      const c = this.category();
      title.setTitle(c ? `${c.name} · Joshua's, Cranston RI` : "Joshua's");
    });
  }
}
