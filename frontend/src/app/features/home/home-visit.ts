import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BUSINESS } from '../../core/data/business';
import { PHOTOS } from '../../core/data/photos';

@Component({
  selector: 'app-home-visit',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="visit" aria-labelledby="visit-title">
      <div class="wrap visit__grid">
        <div class="visit__text">
          <h2 id="visit-title">Bring it in, or book a time for a fitting</h2>
          <a class="visit__street" [href]="b.mapHref" target="_blank" rel="noopener">{{ b.street }}, {{ b.city }}</a>
          <div class="actions">
            <a class="btn" routerLink="/book">Book an appointment</a>
            <a class="btn btn--ghost" routerLink="/track">Track an order</a>
          </div>
        </div>
        <div class="frame frame--zoom visit__img">
          <img [src]="photo.src" [attr.srcset]="photo.srcset" sizes="(max-width: 900px) 100vw, 40vw"
            [width]="photo.width" [height]="photo.height" [alt]="photo.alt" loading="lazy" />
        </div>
      </div>
    </section>
  `,
  styles: `
    .visit { background: var(--brand); padding-block: clamp(64px, 8vw, 104px); }
    .visit__grid { display: grid; grid-template-columns: 7fr 5fr; gap: clamp(32px, 5vw, 72px); align-items: center; }
    h2 { margin-bottom: 24px; }
    .visit__street { display: inline-block; margin-bottom: 40px; font: 400 clamp(2.25rem, 5vw, 4rem)/1.02 var(--font-display); letter-spacing: -.03em; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 8px; }
    .visit__street:hover { text-decoration-thickness: 4px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .visit__img { aspect-ratio: 1; }
    @media (max-width: 900px) { .visit__grid { grid-template-columns: 1fr; } .visit__img { aspect-ratio: 4 / 3; } }
  `,
})
export class HomeVisit {
  protected readonly b = BUSINESS;
  protected readonly photo = PHOTOS.tools;
}
