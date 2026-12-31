import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Contact } from './contact.component';

describe('Contact', () => {
  let fixture: ComponentFixture<Contact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the heading, subcopy and message box', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.contact__heading')?.textContent).toContain(
      'Have a project or a technical problem to solve?',
    );
    expect(el.querySelector('.contact__subcopy')?.textContent).toContain(
      'Share what you are working on',
    );
    const input = el.querySelector('.contact__input') as HTMLTextAreaElement;
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('hello@port992.net');
    expect(input.maxLength).toBe(1000);
  });

  it('toggles the expanded field state as text is entered and cleared', () => {
    const el = fixture.nativeElement as HTMLElement;
    const field = el.querySelector('.contact__field') as HTMLElement;
    const input = el.querySelector('.contact__input') as HTMLTextAreaElement;

    expect(field.classList.contains('contact__field--has-value')).toBe(false);

    input.value = 'Hello there';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(field.classList.contains('contact__field--has-value')).toBe(true);

    input.value = '';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(field.classList.contains('contact__field--has-value')).toBe(false);
  });

  it('shows the counter and updates it on input', () => {
    const el = fixture.nativeElement as HTMLElement;
    const counter = () => el.querySelector('.contact__counter')?.textContent?.trim();
    expect(counter()).toBe('0 / 1000');

    const input = el.querySelector('.contact__input') as HTMLTextAreaElement;
    input.value = 'Hello there';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(counter()).toBe('11 / 1000');
  });
});
