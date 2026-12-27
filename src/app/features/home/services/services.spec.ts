import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Services } from './services.component';

describe('Services', () => {
  let fixture: ComponentFixture<Services>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Services],
    }).compileComponents();

    fixture = TestBed.createComponent(Services);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders three service cards', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.services__card').length).toBe(3);
  });

  it('renders the front-face titles in order', () => {
    const el = fixture.nativeElement as HTMLElement;
    const titles = Array.from(
      el.querySelectorAll('.services__card-face--front .services__card-title'),
    ).map((e) => e.textContent?.trim());
    expect(titles).toEqual(['Development', 'Security', 'Operations']);
  });

  it('renders the principles strip', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.services__principle').length).toBe(4);
  });

  it('flips a card open and closed via its icon button', () => {
    const el = fixture.nativeElement as HTMLElement;
    const card = el.querySelector('.services__card') as HTMLElement;
    const frontButton = card.querySelector(
      '.services__card-face--front app-service-icon-button button',
    ) as HTMLButtonElement;

    expect(card.classList.contains('services__card--flipped')).toBe(false);

    frontButton.click();
    fixture.detectChanges();
    expect(card.classList.contains('services__card--flipped')).toBe(true);

    const backButton = card.querySelector(
      '.services__card-face--back app-service-icon-button button',
    ) as HTMLButtonElement;
    backButton.click();
    fixture.detectChanges();
    expect(card.classList.contains('services__card--flipped')).toBe(false);
  });

  it('exposes only the visible face to assistive tech by default', () => {
    const el = fixture.nativeElement as HTMLElement;
    const card = el.querySelector('.services__card') as HTMLElement;
    const front = card.querySelector('.services__card-face--front') as HTMLElement;
    const back = card.querySelector('.services__card-face--back') as HTMLElement;

    expect(front.getAttribute('aria-hidden')).toBe('false');
    expect(back.getAttribute('aria-hidden')).toBe('true');
  });
});
