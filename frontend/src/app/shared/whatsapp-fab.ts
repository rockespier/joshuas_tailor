import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BUSINESS } from '../core/data/business';

@Component({
  selector: 'app-whatsapp-fab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="fab"
      [href]="href"
      target="_blank"
      rel="noopener"
      aria-label="Message us on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path
          fill="#fff"
          d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.74A13 13 0 0 0 16.04 29C23.2 29 29 23.17 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.95-.53-5.65-1.54l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.76 10.76 0 0 1 5.24 16c0-5.95 4.85-10.8 10.8-10.8 5.94 0 10.76 4.85 10.76 10.8 0 5.96-4.82 10.8-10.76 10.8Zm5.92-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.1-.51-.16-.73.16-.21.32-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.5-2.62-1.6-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.86.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.14 1.33 3.35c.16.22 2.3 3.5 5.56 4.9.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.1 1.92-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.37Z"
        />
      </svg>
      <span class="fab__label">WhatsApp</span>
    </a>
  `,
  styles: `
    .fab {
      position: fixed; right: 20px; bottom: 20px; z-index: 60;
      display: inline-flex; align-items: center; gap: 10px;
      height: 60px; padding: 0 15px; border-radius: 30px;
      background: #25d366; color: #fff; text-decoration: none; font-weight: 700;
      box-shadow: 0 10px 30px rgba(20, 19, 17, 0.25);
      transition: transform 200ms var(--ease), padding 200ms var(--ease);
    }
    .fab:hover { transform: translateY(-2px); padding-right: 22px; }
    .fab__label { max-width: 0; overflow: hidden; white-space: nowrap; transition: max-width 240ms var(--ease); }
    .fab:hover .fab__label, .fab:focus-visible .fab__label { max-width: 120px; }
  `,
})
export class WhatsappFab {
  protected readonly href =
    BUSINESS.whatsappHref + '?text=' + encodeURIComponent("Hi Joshua's, I have a question about ");
}
