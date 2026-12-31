import { TestBed } from '@angular/core/testing';
import { TelegramContact } from './telegram-contact';

describe('TelegramContact', () => {
  it('renders a secure, accessible link for a configured Telegram contact', async () => {
    const fixture = TestBed.createComponent(TelegramContact);
    fixture.componentRef.setInput('url', 'https://t.me/example_contact');
    await fixture.whenStable();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(link.getAttribute('href')).toBe('https://t.me/example_contact');
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
    expect(link.rel).toContain('noreferrer');
    expect(link.getAttribute('aria-label')).toContain('Telegram');
    fixture.destroy();
  });

  it.each(['', 'https://example.com/port992', 'http://t.me/example_contact', 'https://t.me/'])(
    'does not render a link for an invalid or missing contact URL: %s',
    async url => {
      const fixture = TestBed.createComponent(TelegramContact);
      fixture.componentRef.setInput('url', url);
      await fixture.whenStable();
      expect(fixture.nativeElement.querySelector('a')).toBeNull();
      fixture.destroy();
    },
  );
});
