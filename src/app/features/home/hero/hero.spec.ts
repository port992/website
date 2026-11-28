import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hero } from './hero.component';

describe('Hero', () => {
  let fixture: ComponentFixture<Hero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the wordmark, tagline, subcopy and accent line', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.hero__wordmark')?.tagName).toBe('APP-LOGO');
    expect(el.querySelector('.hero__copy')?.textContent).toContain(
      'INDEPENDENT ENGINEERING STUDIO',
    );
    expect(el.querySelector('h1')?.textContent).toBe(
      'Software, web, Linux and infrastructure services.',
    );
    expect(el.querySelector('.hero__subcopy')?.textContent).toContain(
      'Digital solutions built with care for security, performance and maintainability.',
    );
    expect(el.querySelector('.hero__accent')?.textContent).toContain(
      'engineering --made-simple',
    );
  });

  it('renders three pillars and two CTAs', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.hero__pillar').length).toBe(3);
    expect(el.querySelectorAll('.hero__cta').length).toBe(2);
  });
});
