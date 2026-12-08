import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Photo } from '../core/models';

/**
 * Before/after comparison. A native range input drives the split, so mouse, touch and
 * keyboard (arrows, Home/End) all work and screen readers announce the value.
 */
@Component({
  selector: 'app-before-after',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ba" [style.--pos.%]="pos()">
      <img class="ba__img ba__after" [src]="after().src" [attr.srcset]="after().srcset" sizes="(max-width: 900px) 100vw, 600px"
        [width]="after().width" [height]="after().height" [alt]="after().alt" loading="lazy" />
      <div class="ba__before" aria-hidden="true">
        <img class="ba__img" [class.ba__img--aged]="ageBefore()" [src]="before().src" [attr.srcset]="before().srcset"
          sizes="(max-width: 900px) 100vw, 600px" [width]="before().width" [height]="before().height" alt="" loading="lazy" />
      </div>
      <span class="ba__tag ba__tag--before" aria-hidden="true">Before</span>
      <span class="ba__tag ba__tag--after" aria-hidden="true">After</span>
      <span class="ba__handle" aria-hidden="true"><span class="ba__knob">‹ ›</span></span>
      <input
        class="ba__range"
        type="range"
        min="0"
        max="100"
        [value]="pos()"
        (input)="onInput($event)"
        [attr.aria-label]="label()"
        [attr.aria-valuetext]="pos() + '% before'"
      />
    </div>
  `,
  styles: `
    :host { display: block; }
    .ba { position: relative; overflow: hidden; aspect-ratio: 3 / 4; background: var(--surface); user-select: none; touch-action: pan-y; }
    .ba__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .ba__img--aged { filter: sepia(0.55) saturate(0.7) brightness(0.82) contrast(0.92); }
    .ba__before { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--pos)) 0 0); }
    .ba__handle { position: absolute; top: 0; bottom: 0; left: var(--pos); width: 2px; margin-left: -1px; background: #fff; pointer-events: none; }
    .ba__knob { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 52px; height: 52px;
      transform: translate(-50%, -50%); border-radius: 50%; background: var(--brand); color: var(--ink); font-weight: 700; letter-spacing: 2px;
      box-shadow: 0 6px 18px rgba(0,0,0,.25); transition: transform 160ms var(--ease); }
    .ba:hover .ba__knob { transform: translate(-50%, -50%) scale(1.06); }
    .ba__tag { position: absolute; top: 16px; padding: 6px 12px; background: rgba(20,19,17,.8); color: #fff; font-size: .8125rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; pointer-events: none; }
    .ba__tag--before { left: 16px; }
    .ba__tag--after { right: 16px; }
    .ba__range { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
    .ba__range:focus-visible + * , .ba:has(.ba__range:focus-visible) { outline: 3px solid var(--focus); outline-offset: 3px; }
  `,
})
export class BeforeAfter {
  readonly before = input.required<Photo>();
  readonly after = input.required<Photo>();
  readonly label = input('Drag to compare before and after');
  /** Prototype only: simulates a yellowed garment when no real "before" photo exists. */
  readonly ageBefore = input(false);
  protected readonly pos = signal(50);

  protected onInput(event: Event): void {
    this.pos.set(Number((event.target as HTMLInputElement).value));
  }
}
