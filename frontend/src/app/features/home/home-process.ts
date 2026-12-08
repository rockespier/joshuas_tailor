import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  selector: 'app-home-process',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="process" class="section section--alt" aria-labelledby="process-title">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow">How it works</p>
            <h2 id="process-title">From the counter to your closet, in five steps</h2>
          </div>
          <p>Nothing is sent out. Every step happens in our shop, and you can see your order’s progress online.</p>
        </div>
        <ol class="steps">
          @for (s of catalog.process; track s.title; let i = $index) {
            <li class="step">
              <div class="frame frame--zoom step__img">
                <img [src]="s.photo.src" [attr.srcset]="s.photo.srcset" sizes="(max-width: 640px) 120px, 240px"
                  [width]="s.photo.width" [height]="s.photo.height" [alt]="s.photo.alt" loading="lazy" />
              </div>
              <span class="step__num" aria-hidden="true">{{ i + 1 }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px; list-style: none; margin: 0; padding: 0; counter-reset: s; }
    .step__img { aspect-ratio: 3 / 4; margin-bottom: 20px; }
    .step__num { display: grid; place-items: center; width: 40px; height: 40px; margin-bottom: 16px; border-radius: 50%; background: var(--brand); font: 500 1.125rem/1 var(--font-display); }
    .step h3 { margin-bottom: 8px; }
    .step p { color: var(--muted); font-size: .9375rem; }
    @media (max-width: 1024px) { .steps { grid-template-columns: repeat(3, 1fr); row-gap: 48px; } }
    @media (max-width: 640px) {
      .steps { grid-template-columns: 1fr; }
      .step { display: grid; grid-template-columns: 120px 1fr; column-gap: 20px; align-items: start; }
      .step__img { grid-row: span 3; margin: 0; }
      .step__num { width: 32px; height: 32px; margin-bottom: 8px; }
    }
  `,
})
export class HomeProcess {
  protected readonly catalog = inject(CatalogService);
}
