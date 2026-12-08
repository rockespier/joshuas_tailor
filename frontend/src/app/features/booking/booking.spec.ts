import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Booking } from './booking';

describe('Booking', () => {
  const click = (el: HTMLElement, selector: string, index = 0) =>
    (el.querySelectorAll(selector)[index] as HTMLElement).click();

  it('walks the three steps and shows a confirmation', async () => {
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    TestBed.configureTestingModule({ imports: [Booking], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Booking);
    fixture.componentRef.setInput('service', 'alterations');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    // Step 1: preselected from the query param
    expect(el.querySelector('.choice[aria-pressed=true]')?.textContent).toContain('Alterations');
    click(el, '.nav-row .btn');
    await fixture.whenStable();

    // Step 2: day then time
    click(el, '.day');
    await fixture.whenStable();
    expect(el.querySelectorAll('.slot').length).toBeGreaterThan(10);
    click(el, '.slot', 2);
    await fixture.whenStable();
    expect(el.querySelector('.summary')?.textContent).toMatch(/9:30 AM/);
    click(el, '.nav-row .btn', 1);
    await fixture.whenStable();

    // Step 3: validation, then details
    const submit = el.querySelector('button[type=submit]') as HTMLButtonElement;
    submit.click();
    await fixture.whenStable();
    expect(el.querySelectorAll('.field .error').length).toBe(3);

    const type = (id: string, v: string) => {
      const input = el.querySelector('#' + id) as HTMLInputElement;
      input.value = v;
      input.dispatchEvent(new Event('input'));
    };
    type('name', 'Maria Lopez');
    type('email', 'maria@example.com');
    type('phone', '(401) 555-0100');
    submit.click();
    await new Promise((r) => setTimeout(r, 700));
    await fixture.whenStable();

    expect(el.querySelector('.done h1')?.textContent).toContain('Maria');
    expect(el.querySelector('.done__summary')?.textContent).toMatch(/JA-\d{6}/);
  });
});
