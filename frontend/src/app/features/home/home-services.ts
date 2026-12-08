import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  selector: 'app-home-services',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="services" class="section section--alt" aria-labelledby="services-title">
      <div class="wrap">
        <div class="head-row">
          <div>
            <p class="eyebrow">Our services</p>
            <h2 id="services-title">Everything your clothes need, under one roof</h2>
          </div>
          <p>From a quick hem to a wedding gown, every piece is cleaned, altered and pressed in our Cranston shop.</p>
        </div>
        <ul class="grid">
          @for (c of catalog.categories; track c.slug; let i = $index) {
            <li>
              <a class="card" [routerLink]="['/services', c.slug]">
                <div class="frame card__img">
                  <img [src]="c.photo.src" [attr.srcset]="c.photo.srcset" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    [width]="c.photo.width" [height]="c.photo.height" [alt]="c.photo.alt" loading="lazy" />
                </div>
                <div class="card__body">
                  <span class="card__num">0{{ i + 1 }}</span>
                  <h3>{{ c.name }}</h3>
                  <p>{{ c.summary }}</p>
                  <span class="link">View services <span class="arrow" aria-hidden="true">→</span></span>
                </div>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; list-style: none; margin: 0; padding: 0; }
    .card { display: flex; flex-direction: column; height: 100%; background: var(--ground); text-decoration: none; transition: transform 220ms var(--ease), box-shadow 220ms var(--ease); }
    .card:hover { transform: translateY(-2px); box-shadow: 0 14px 30px rgba(20,19,17,.08); }
    .card__img { aspect-ratio: 4 / 3; }
    .card__body { display: flex; flex-direction: column; gap: 10px; flex: 1; padding: 24px 24px 12px; }
    .card__num { font: 500 .8125rem/1 var(--font-text); letter-spacing: .12em; color: var(--muted); }
    .card h3 { font: 400 1.75rem/1.15 var(--font-display); letter-spacing: -.01em; }
    .card p { color: var(--muted); flex: 1; }
    .card .link { align-self: flex-start; }
    @media (max-width: 1024px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class HomeServices {
  protected readonly catalog = inject(CatalogService);
}
