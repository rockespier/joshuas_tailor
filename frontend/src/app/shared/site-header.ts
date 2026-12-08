import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BUSINESS, HOURS, formatTime } from '../core/data/business';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'menuOpen.set(false)' },
  template: `
    <div class="topbar">
      <div class="wrap topbar__inner">
        <p class="topbar__hours">
          <span class="dot" aria-hidden="true"></span>
          Mon–Fri 8:30 AM–5 PM · Sat 8:30 AM–4:30 PM · Sun closed
        </p>
        <p class="topbar__today">{{ today() }}</p>
        <div class="topbar__contact">
          <a [href]="business.mapHref" target="_blank" rel="noopener">{{ business.street }}, {{ business.city }}</a>
          <a [href]="business.phoneHref">{{ business.phoneDisplay }}</a>
        </div>
      </div>
    </div>
    <header class="nav">
      <div class="wrap nav__inner">
        <a routerLink="/" class="nav__logo" aria-label="Joshua's Alterations & Dry Cleaner, home" (click)="menuOpen.set(false)">
          <img src="brand/logo.png" alt="" width="152" height="140" />
          <span class="nav__name">Joshua's<small>Alterations &amp; Dry Cleaner</small></span>
        </a>
        <nav id="site-menu" class="nav__menu" [class.is-open]="menuOpen()" aria-label="Main">
          <ul>
            @for (item of links; track item.label) {
              <li>
                <a [routerLink]="item.path" [fragment]="item.fragment" (click)="menuOpen.set(false)">{{ item.label }}</a>
              </li>
            }
          </ul>
          <a routerLink="/book" class="btn btn--brand nav__cta-mobile" (click)="menuOpen.set(false)">Book an appointment</a>
        </nav>
        <a routerLink="/book" class="btn btn--brand nav__cta">Book an appointment</a>
        <button
          type="button"
          class="nav__toggle"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="site-menu"
          (click)="menuOpen.set(!menuOpen())"
        >
          <span class="sr-only">{{ menuOpen() ? 'Close menu' : 'Open menu' }}</span>
          <span class="bars" [class.is-x]="menuOpen()" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </header>
  `,
  styles: `
    :host { position: sticky; top: 0; z-index: 50; display: block; }
    .topbar { background: var(--ink); color: #e9e4da; font-size: 0.8125rem; }
    .topbar__inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 40px; }
    .topbar p { display: flex; align-items: center; gap: 10px; }
    .topbar a { color: #e9e4da; text-decoration: none; padding-block: 10px; }
    .topbar a:hover { color: var(--brand); }
    .topbar__contact { display: flex; gap: 24px; }
    .topbar .topbar__today { display: none; }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--brand); }
    .nav { background: var(--ground); border-bottom: 1px solid var(--line); }
    .nav__inner { display: flex; align-items: center; gap: 32px; min-height: 76px; }
    .nav__logo { display: flex; align-items: center; gap: 12px; text-decoration: none; margin-right: auto; }
    .nav__logo img { width: 58px; height: auto; }
    .nav__name { font: 500 1.375rem/1 var(--font-display); letter-spacing: -0.01em; display: grid; gap: 4px; }
    .nav__name small { font: 600 0.6875rem/1 var(--font-text); letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
    .nav__menu ul { display: flex; gap: 28px; list-style: none; margin: 0; padding: 0; }
    .nav__menu a:not(.btn) { position: relative; display: inline-flex; align-items: center; min-height: 44px; font-weight: 500; font-size: 0.9375rem; text-decoration: none; }
    .nav__menu a:not(.btn)::after { content: ''; position: absolute; left: 0; right: 0; bottom: 10px; height: 1.5px; background: var(--ink); transform: scaleX(0); transform-origin: left; transition: transform 220ms var(--ease); }
    .nav__menu a:not(.btn):hover::after { transform: scaleX(1); }
    .nav__cta-mobile, .nav__toggle { display: none; }
    .nav__toggle { width: 48px; height: 48px; border: 1.5px solid var(--ink); background: transparent; border-radius: var(--radius); cursor: pointer; }
    .bars { display: grid; gap: 6px; width: 20px; margin: auto; }
    .bars i { display: block; height: 2px; background: var(--ink); transition: transform 200ms var(--ease); }
    .bars.is-x i:first-child { transform: translateY(4px) rotate(45deg); }
    .bars.is-x i:last-child { transform: translateY(-4px) rotate(-45deg); }

    @media (max-width: 1100px) {
      .topbar .topbar__hours { display: none; }
      .topbar .topbar__today { display: flex; }
      .nav__cta { display: none; }
      .nav__toggle { display: block; }
      .nav__menu { position: fixed; inset: 116px 0 0 0; display: none; flex-direction: column; gap: 32px; padding: 32px var(--gutter); background: var(--ground); overflow-y: auto; }
      .nav__menu.is-open { display: flex; }
      .nav__menu ul { flex-direction: column; gap: 4px; }
      .nav__menu a:not(.btn) { font: 400 2rem/1.2 var(--font-display); min-height: 56px; }
      .nav__cta-mobile { display: inline-flex; width: 100%; }
    }
    @media (max-width: 560px) {
      .topbar__contact a:first-child { display: none; }
      .nav__name small { display: none; }
    }
  `,
})
export class SiteHeader {
  protected readonly business = BUSINESS;
  protected readonly menuOpen = signal(false);
  protected readonly links = [
    { label: 'Services', path: '/', fragment: 'services' },
    { label: 'Prices', path: '/', fragment: 'prices' },
    { label: 'Bridal', path: '/', fragment: 'bridal' },
    { label: 'How it works', path: '/', fragment: 'process' },
    { label: 'FAQ', path: '/', fragment: 'faq' },
    { label: 'Track order', path: '/track', fragment: undefined },
  ];
  protected readonly today = computed(() => {
    const h = HOURS.find((d) => d.day === new Date().getDay());
    return h?.open && h.close ? `Today ${formatTime(h.open)}–${formatTime(h.close)}` : 'Closed today';
  });
}
