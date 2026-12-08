import { TestBed } from '@angular/core/testing';
import { PHOTOS } from '../core/data/photos';
import { BeforeAfter } from './before-after';

describe('BeforeAfter', () => {
  it('moves the split when the range input changes', async () => {
    const fixture = TestBed.createComponent(BeforeAfter);
    fixture.componentRef.setInput('before', PHOTOS.gown);
    fixture.componentRef.setInput('after', PHOTOS.gown);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const range = el.querySelector('input[type=range]') as HTMLInputElement;
    expect(range.getAttribute('aria-label')).toContain('before and after');

    range.value = '20';
    range.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect((el.querySelector('.ba') as HTMLElement).style.getPropertyValue('--pos')).toBe('20%');
    expect(range.getAttribute('aria-valuetext')).toBe('20% before');
  });
});
