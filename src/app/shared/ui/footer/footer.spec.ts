import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer', () => {
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the brand, footer navigation and copyright', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-logo')).toBeTruthy();
    const links = el.querySelectorAll('nav a');
    expect(links.length).toBe(3);
    expect(el.querySelector('.footer__copyright')?.textContent).toContain(
      'port992.net',
    );
  });
});
