import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../core/data/photos';

@Component({
  selector: 'app-home-hero',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero" aria-labelledby="hero-title">
      <div class="wrap hero__grid">
        <div class="hero__text">
          <p class="eyebrow">Rolfe Square, Cranston · Since 1991</p>
          <h1 id="hero-title">Tailoring, bridal and dry cleaning, done right here.</h1>
          <p class="lede">
            Alterations, wedding gowns and dry cleaning, all finished on the premises by the same hands for over
            30 years. Try it on before you leave.
          </p>
          <div class="hero__actions">
            <a routerLink="/book" class="btn btn--brand">Book an appointment</a>
            <a routerLink="/" fragment="prices" class="btn btn--ghost">See prices</a>
          </div>
          <ul class="hero__facts">
            <li><strong>30+</strong> years in Cranston</li>
            <li><strong>Same-day</strong> service before 10 AM</li>
            <li><strong>On site</strong> tailoring and pressing</li>
          </ul>
        </div>
        <div class="hero__media frame">
          <img
            [src]="photo.src"
            [attr.srcset]="photo.srcset"
            sizes="(max-width: 900px) 100vw, 50vw"
            [width]="photo.width"
            [height]="photo.height"
            [alt]="photo.alt"
            fetchpriority="high"
          />
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero { padding-block: clamp(40px, 6vw, 72px) clamp(64px, 8vw, 104px); }
    .hero__grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 5vw, 72px); align-items: center; }
    .hero__text > * { animation: enter 700ms var(--ease) both; }
    .hero__text > :nth-child(2) { animation-delay: 80ms; }
    .hero__text > :nth-child(3) { animation-delay: 160ms; }
    .hero__text > :nth-child(4) { animation-delay: 240ms; }
    .hero__text > :nth-child(5) { animation-delay: 320ms; }
    h1 { margin-bottom: 24px; }
    .lede { max-width: 48ch; margin-bottom: 36px; }
    .hero__actions { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 48px; }
    .hero__facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin: 0; padding: 24px 0 0; list-style: none; border-top: 1px solid var(--line); color: var(--muted); font-size: .9375rem; line-height: 1.4; }
    .hero__facts strong { display: block; margin-bottom: 4px; color: var(--ink); font: 500 1.625rem/1.1 var(--font-display); }
    .hero__media { aspect-ratio: 4 / 5; animation: enter 900ms 120ms var(--ease) both; }
    @media (max-width: 900px) {
      .hero__grid { grid-template-columns: 1fr; }
      .hero__media { aspect-ratio: 4 / 3; order: -1; }
    }
    @media (max-width: 480px) {
      .hero__actions .btn { width: 100%; }
      .hero__facts { grid-template-columns: 1fr; gap: 16px; }
    }
  `,
})
export class HomeHero {
  protected readonly photo = PHOTOS.hero;
}
