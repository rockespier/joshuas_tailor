import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BUSINESS } from '../../core/data/business';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  selector: 'app-home-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="faq" class="section" aria-labelledby="faq-title">
      <div class="wrap faq">
        <div class="faq__head">
          <p class="eyebrow">FAQ</p>
          <h2 id="faq-title">Questions we hear at the counter</h2>
          <p class="lede">Something else? Call <a [href]="business.phoneHref">{{ business.phoneDisplay }}</a> or message us on WhatsApp.</p>
        </div>
        <div class="faq__list">
          @for (f of catalog.faqs; track f.question; let first = $first) {
            <details [open]="first">
              <summary>
                <span>{{ f.question }}</span>
                <span class="plus" aria-hidden="true"></span>
              </summary>
              <p>{{ f.answer }}</p>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .faq { display: grid; grid-template-columns: 5fr 7fr; gap: clamp(40px, 6vw, 96px); align-items: start; }
    .faq__head h2 { margin-bottom: 20px; }
    .faq__head a { color: var(--ink); font-weight: 600; }
    .faq__list { border-top: 1px solid var(--line); }
    details { border-bottom: 1px solid var(--line); }
    summary { display: flex; justify-content: space-between; align-items: center; gap: 24px; min-height: 72px; padding: 16px 0; font: 600 1.125rem/1.35 var(--font-text); cursor: pointer; list-style: none; }
    summary::-webkit-details-marker { display: none; }
    summary:hover span:first-child { text-decoration: underline; text-underline-offset: 4px; }
    .plus { position: relative; flex: none; width: 32px; height: 32px; border-radius: 50%; border: 1.5px solid var(--ink); transition: background 180ms var(--ease); }
    .plus::before, .plus::after { content: ''; position: absolute; top: 50%; left: 50%; width: 12px; height: 1.5px; background: var(--ink); transform: translate(-50%, -50%); transition: transform 220ms var(--ease); }
    .plus::after { transform: translate(-50%, -50%) rotate(90deg); }
    details[open] .plus { background: var(--brand); border-color: var(--brand); }
    details[open] .plus::after { transform: translate(-50%, -50%) rotate(0); }
    details p { padding: 0 56px 24px 0; color: var(--muted); font-size: 1.0625rem; }
    @media (max-width: 900px) { .faq { grid-template-columns: 1fr; } details p { padding-right: 0; } }
  `,
})
export class HomeFaq {
  protected readonly catalog = inject(CatalogService);
  protected readonly business = BUSINESS;
}
