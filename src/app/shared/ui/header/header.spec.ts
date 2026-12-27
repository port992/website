import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the brand and primary navigation', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-logo')).toBeTruthy();
    const links = el.querySelectorAll('nav a');
    expect(links.length).toBe(3);
  });

  it('toggles the mobile menu', () => {
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector('.header__toggle') as HTMLButtonElement;
    const nav = el.querySelector('.header__nav') as HTMLElement;

    expect(toggle).toBeTruthy();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(nav.classList.contains('header__nav--open')).toBe(false);

    toggle.click();
    fixture.detectChanges();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(nav.classList.contains('header__nav--open')).toBe(true);
  });
});
