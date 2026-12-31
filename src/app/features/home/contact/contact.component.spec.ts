import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contact } from './contact.component';

describe('Contact', () => {
  let fixture: ComponentFixture<Contact>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => fixture.destroy());

  const heading = () => el.querySelector('.contact__step-heading')?.textContent?.trim();
  const next = () => el.querySelector<HTMLButtonElement>('button.contact__send')!;
  const clickNext = () => {
    next().click();
    fixture.detectChanges();
  };
  const back = () => {
    el.querySelector<HTMLButtonElement>('.contact__back')!.click();
    fixture.detectChanges();
  };
  const selectCategory = (index = 0) => {
    el.querySelectorAll<HTMLInputElement>('input[type=radio]')[index].click();
    fixture.detectChanges();
  };
  const enter = (selector: string, value: string) => {
    const input = el.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const toEmail = () => {
    selectCategory();
    clickNext();
    enter('#contact-message', 'Hello, I have a project.');
    clickNext();
  };

  it('creates the component and preserves the original section and email link', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(el.querySelector('.contact__heading')?.textContent).toContain(
      'Have a project or a technical problem to solve?',
    );
    expect(el.querySelector('.contact__subcopy')?.textContent).toContain(
      'Share what you are working on',
    );
    expect(el.querySelector('.contact__address')?.getAttribute('href')).toBe(
      'mailto:hello@port992.net',
    );
    expect(el.querySelector('.contact__arcs')).toBeTruthy();
  });

  it('starts on the category step and requires an option before continuing', () => {
    expect(heading()).toBe('What would you like to discuss?');
    expect(el.querySelectorAll('input[type=radio]')).toHaveLength(4);
    expect(next().disabled).toBe(true);
    // Even a direct form submission must not bypass the missing category.
    el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    fixture.detectChanges();
    expect(heading()).toBe('What would you like to discuss?');

    selectCategory(1);
    expect(next().disabled).toBe(false);
    clickNext();
    expect(heading()).toBe('Tell us a little more.');
    expect(el.querySelector('.contact__progress')?.textContent).toContain('Step 2 of 4');
  });

  it('focuses the next step heading when continuing', async () => {
    selectCategory();
    clickNext();
    await fixture.whenStable();
    expect(document.activeElement).toBe(el.querySelector('.contact__step-heading'));
  });

  it('preserves the message counter, expansion and 1000-character limit', () => {
    selectCategory();
    clickNext();
    const input = el.querySelector<HTMLTextAreaElement>('#contact-message')!;
    const counter = () => el.querySelector('.contact__counter')?.textContent?.trim();
    const field = el.querySelector('.contact__field')!;

    expect(input.maxLength).toBe(1000);
    expect(counter()).toBe('0 / 1000');
    expect(field.classList.contains('contact__field--has-value')).toBe(false);
    expect(next().disabled).toBe(true);

    enter('#contact-message', 'Hello there');
    expect(counter()).toBe('11 / 1000');
    expect(field.classList.contains('contact__field--has-value')).toBe(true);
    expect(next().disabled).toBe(false);

    enter('#contact-message', 'a'.repeat(1001));
    expect(counter()).toBe('1000 / 1000');

    enter('#contact-message', '');
    expect(counter()).toBe('0 / 1000');
    expect(field.classList.contains('contact__field--has-value')).toBe(false);
  });

  it('rejects whitespace-only messages', () => {
    selectCategory();
    clickNext();
    enter('#contact-message', '   ');
    expect(next().disabled).toBe(true);
  });

  it('requires a valid email address before review', () => {
    toEmail();
    expect(heading()).toBe('Where can we reach you?');
    const input = el.querySelector<HTMLInputElement>('#contact-email')!;
    expect(input.type).toBe('email');
    expect(input.autocomplete).toBe('email');
    expect(next().disabled).toBe(true);

    enter('#contact-email', 'invalid');
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(next().disabled).toBe(true);

    enter('#contact-email', 'visitor@example.com');
    expect(next().disabled).toBe(false);
    expect(input.getAttribute('aria-invalid')).toBeNull();
    clickNext();
    expect(heading()).toBe('Review your enquiry.');
  });

  it('keeps entered values when moving backward and forward', () => {
    toEmail();
    enter('#contact-email', 'visitor@example.com');
    back();
    expect(el.querySelector<HTMLTextAreaElement>('#contact-message')!.value).toBe(
      'Hello, I have a project.',
    );
    back();
    expect(el.querySelector<HTMLInputElement>('input[type=radio]:checked')?.value).toBe(
      'Start a project',
    );
    selectCategory(2);
    clickNext();
    clickNext();
    expect(el.querySelector<HTMLInputElement>('#contact-email')!.value).toBe('visitor@example.com');
    clickNext();
    expect(el.querySelector('.contact__review')?.textContent).toContain(
      'Partnership or collaboration',
    );
    back();
    expect(el.querySelector<HTMLInputElement>('#contact-email')!.value).toBe('visitor@example.com');
  });

  it('reviews the three values and prepares an encoded email draft without claiming to send', () => {
    selectCategory(1);
    clickNext();
    enter('#contact-message', 'Hello & welcome!\nQuestions? cc=example@example.com');
    clickNext();
    enter('#contact-email', 'visitor+test@example.com');
    clickNext();

    const details = el.querySelector('.contact__review')!.textContent;
    expect(details).toContain('Technical support');
    expect(details).toContain('Hello & welcome!');
    expect(details).toContain('visitor+test@example.com');
    expect(el.querySelector('.contact__help')?.textContent).toContain('Nothing has been sent.');

    const link = el.querySelector<HTMLAnchorElement>('a.contact__send')!;
    const url = new URL(link.href);
    expect(url.protocol).toBe('mailto:');
    expect(url.pathname).toBe('hello@port992.net');
    expect(url.searchParams.get('subject')).toBe('Technical support');
    expect(url.searchParams.get('body')).toBe(
      'Hello & welcome!\r\nQuestions? cc=example@example.com\r\n\r\nReply email: visitor+test@example.com',
    );
    expect(url.searchParams.has('cc')).toBe(false);
    expect(el.querySelector('button[type=submit]')).toBeNull();
  });
});
