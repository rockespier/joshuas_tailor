import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../core/data/photos';
import { BeforeAfter } from '../../shared/before-after';

@Component({
  selector: 'app-home-bridal',
  imports: [RouterLink, BeforeAfter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="bridal" class="section section--ink" aria-labelledby="bridal-title">
      <div class="wrap split">
        <div class="frame frame--zoom split__img">
          <img [src]="bride.src" [attr.srcset]="bride.srcset" sizes="(max-width: 900px) 100vw, 50vw"
            [width]="bride.width" [height]="bride.height" [alt]="bride.alt" loading="lazy" />
        </div>
        <div class="split__text">
          <p class="eyebrow">Specialist care</p>
          <h2 id="bridal-title">Your wedding gown, fitted by one tailor from first pin to final press</h2>
          <p class="lede">
            Hems through every layer of lace, bustles your maid of honour can fasten in a minute, bodices taken in
            to sit just right. Then cleaning and preservation after the day, so it stays white for years.
          </p>
          <ul class="ticks">
            <li>Two or three fittings, booked around your date</li>
            <li>Groom, groomsmen and bridesmaids fitted too</li>
            <li>Gown cleaning and preservation box</li>
          </ul>
          <div class="actions">
            <a class="btn btn--brand" routerLink="/book" [queryParams]="{ service: 'bridal' }">Book a bridal fitting</a>
            <a class="link" routerLink="/services/bridal">Bridal prices <span class="arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="ba-title">
      <div class="wrap split split--reverse">
        <div class="split__text">
          <p class="eyebrow">Before &amp; after</p>
          <h2 id="ba-title">Drag to see what restoration does to a yellowed gown</h2>
          <p class="lede">
            Years in a closet turn silk and satin yellow. Our gown restoration lifts the stain and the age, then
            packs the dress in an acid-free box so it keeps.
          </p>
          <a class="link" routerLink="/services/bridal">Gown cleaning &amp; preservation <span class="arrow" aria-hidden="true">→</span></a>
        </div>
        <app-before-after class="split__img" [before]="gown" [after]="gown" [ageBefore]="true"
          label="Compare the gown before and after restoration" />
      </div>
    </section>
  `,
  styles: `
    .split { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(40px, 6vw, 96px); align-items: center; }
    .split__img { aspect-ratio: 3 / 4; }
    .split--reverse .split__img { order: 2; }
    .split__text h2 { margin-bottom: 24px; }
    .split__text .lede { margin-bottom: 28px; }
    .section--ink .lede { color: #cfc9bf; }
    .ticks { list-style: none; margin: 0 0 36px; padding: 0; display: grid; gap: 12px; }
    .ticks li { position: relative; padding-left: 28px; }
    .ticks li::before { content: ''; position: absolute; left: 0; top: .65em; width: 14px; height: 8px; border-left: 2px solid var(--brand); border-bottom: 2px solid var(--brand); transform: translateY(-50%) rotate(-45deg); }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; }
    .section--ink .link { color: var(--paper); }
    @media (max-width: 900px) {
      .split { grid-template-columns: 1fr; }
      .split__img { aspect-ratio: 4 / 5; }
      .split--reverse .split__img { order: 0; }
    }
  `,
})
export class HomeBridal {
  protected readonly bride = PHOTOS.bride;
  protected readonly gown = PHOTOS.gown;
}
