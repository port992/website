import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should link to the confirmed Telegram contact', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('app-telegram-contact a');
    expect(link.getAttribute('href')).toBe('https://t.me/port992_net');
    fixture.destroy();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});
