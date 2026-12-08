import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BUSINESS, HOURS, formatTime } from '../core/data/business';
import { CATEGORIES } from '../core/data/catalog';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="footer">
      <div class="wrap">
        <div class="footer__grid">
          <div class="footer__visit">
            <img src="brand/logo.png" alt="Joshua's Alterations, Dry Cleaner, since 1991" width="152" height="140" loading="lazy" />
            <a class="footer__address" [href]="b.mapHref" target="_blank" rel="noopener">
              {{ b.street }}<br />{{ b.city }}, {{ b.region }} {{ b.postalCode }}
            </a>
            <p><a [href]="b.phoneHref">{{ b.phoneDisplay }}</a> · <a [href]="'mailto:' + b.email">{{ b.email }}</a></p>
          </div>
          <div>
            <h2 class="footer__h">Hours</h2>
            <dl class="hours">
              @for (d of hours; track d.day) {
                <div [class.is-today]="d.day === todayIndex">
                  <dt>{{ d.label }}</dt>
                  <dd>{{ d.open && d.close ? fmt(d.open) + ' – ' + fmt(d.close) : 'Closed' }}</dd>
                </div>
              }
            </dl>
          </div>
          <div>
            <h2 class="footer__h">Services</h2>
            <ul>
              @for (c of categories; track c.slug) {
                <li><a [routerLink]="['/services', c.slug]">{{ c.name }}</a></li>
              }
            </ul>
          </div>
          <div>
            <h2 class="footer__h">Online</h2>
            <ul>
              <li><a routerLink="/book">Book an appointment</a></li>
              <li><a routerLink="/track">Track an order</a></li>
              @for (s of b.social; track s.label) {
                <li><a [href]="s.href" target="_blank" rel="noopener">{{ s.label }}</a></li>
              }
            </ul>
          </div>
        </div>
        <div class="footer__legal">
          <p>© {{ year }} {{ b.name }}. Family owned in Cranston since {{ b.since }}.</p>
          <p><a routerLink="/credits">Photo credits</a></p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .footer { background: var(--ink); color: #d9d3c8; padding-block: 80px 32px; font-size: 0.9375rem; }
    .footer a { color: #f3efe7; text-decoration: none; }
    .footer a:hover { color: var(--brand); }
    .footer__grid { display: grid; grid-template-columns: 1.4fr 1.2fr 1fr 1fr; gap: 48px; }
    .footer__visit img { width: 128px; margin-bottom: 24px; padding: 10px; border-radius: 50%; background: var(--paper); }
    .footer__address { display: block; font: 400 1.75rem/1.2 var(--font-display); margin-bottom: 16px; }
    .footer__h { font: 600 0.8125rem/1 var(--font-text); letter-spacing: 0.14em; text-transform: uppercase; color: var(--brand); margin-bottom: 20px; }
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
    li a { display: inline-flex; min-height: 36px; align-items: center; }
    .hours { margin: 0; display: grid; gap: 6px; }
    .hours div { display: flex; justify-content: space-between; gap: 16px; font-variant-numeric: tabular-nums; }
    .hours dd { margin: 0; }
    .hours .is-today { color: var(--brand); font-weight: 600; }
    .footer__legal { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; margin-top: 64px; padding-top: 24px; border-top: 1px solid #3a3733; font-size: 0.8125rem; color: #a9a397; }
    @media (max-width: 960px) { .footer__grid { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 560px) { .footer__grid { grid-template-columns: 1fr; } }
  `,
})
export class SiteFooter {
  protected readonly b = BUSINESS;
  protected readonly hours = HOURS;
  protected readonly categories = CATEGORIES;
  protected readonly todayIndex = new Date().getDay();
  protected readonly year = new Date().getFullYear();
  protected fmt = formatTime;
}
