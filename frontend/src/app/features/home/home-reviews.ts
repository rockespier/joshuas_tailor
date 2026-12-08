import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BUSINESS } from '../../core/data/business';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  selector: 'app-home-reviews',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="reviews" class="section section--alt" aria-labelledby="reviews-title">
      <div class="wrap">
        <ul class="guarantees" aria-label="Our guarantees">
          @for (g of catalog.guarantees; track g.title) {
            <li>
              <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M12 2.8 4.5 5.6v5.9c0 4.6 3.1 8.3 7.5 9.7 4.4-1.4 7.5-5.1 7.5-9.7V5.6L12 2.8Z"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="m8.6 12.2 2.4 2.4 4.6-4.8"/></svg>
              <h3>{{ g.title }}</h3>
              <p>{{ g.text }}</p>
            </li>
          }
        </ul>

        <div class="head-row">
          <div>
            <p class="eyebrow">Reviews</p>
            <h2 id="reviews-title">What Cranston says about us</h2>
          </div>
          <a class="google" [href]="business.reviewsHref" target="_blank" rel="noopener">
            <svg viewBox="0 0 48 48" width="28" height="28" aria-hidden="true">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
              <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
            </svg>
            <span>Read our reviews on Google</span>
            <span class="arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <ul class="quotes">
          @for (t of catalog.testimonials; track t.author) {
            <li>
              <figure>
                <blockquote>“{{ t.quote }}”</blockquote>
                <figcaption>
                  <span class="avatar" aria-hidden="true">{{ t.author.charAt(0) }}</span>
                  {{ t.author }}
                </figcaption>
              </figure>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .guarantees { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; list-style: none; margin: 0 0 clamp(72px, 9vw, 112px); padding: 0 0 clamp(48px, 6vw, 72px); border-bottom: 1px solid var(--line); }
    .guarantees svg { color: var(--ink); margin-bottom: 16px; }
    .guarantees h3 { margin-bottom: 6px; }
    .guarantees p { color: var(--muted); }
    .google { display: inline-flex; align-items: center; gap: 12px; min-height: 52px; padding: 10px 20px; background: var(--paper); border: 1px solid var(--line); text-decoration: none; font-weight: 600; transition: transform 180ms var(--ease), box-shadow 180ms var(--ease); }
    .google:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(20,19,17,.08); }
    .google:hover .arrow { transform: translateX(3px); }
    .google .arrow { transition: transform 180ms var(--ease); }
    .quotes { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; list-style: none; margin: 0; padding: 0; }
    .quotes li { display: flex; }
    figure { display: flex; flex-direction: column; justify-content: space-between; gap: 32px; margin: 0; padding: 32px; background: var(--paper); width: 100%; }
    blockquote { margin: 0; font: 400 1.25rem/1.45 var(--font-display); }
    figcaption { display: flex; align-items: center; gap: 12px; font-weight: 600; }
    .avatar { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--brand); font-weight: 700; }
    @media (max-width: 900px) { .guarantees, .quotes { grid-template-columns: 1fr; } }
  `,
})
export class HomeReviews {
  protected readonly catalog = inject(CatalogService);
  protected readonly business = BUSINESS;
}
