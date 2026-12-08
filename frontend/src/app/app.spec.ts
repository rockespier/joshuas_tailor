import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the header with the booking call to action and the WhatsApp button', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.nav__cta')?.textContent).toContain('Book an appointment');
    expect(el.querySelector('app-whatsapp-fab a')?.getAttribute('href')).toContain('wa.me');
  });
});
