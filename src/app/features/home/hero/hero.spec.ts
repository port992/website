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

  it('renders the tagline, subcopy and terminal prompt', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.hero__copy')?.textContent).toContain(
      'INDEPENDENT ENGINEERING STUDIO',
    );
    expect(el.querySelector('h1')?.textContent).toBe('Security driven');
    expect(el.querySelector('.hero__subcopy')?.textContent).toContain(
      'built with security, performance and maintainability',
    );
    expect(el.querySelector('.hero__terminal-command')).toBeTruthy();
  });

  it('renders the $ prompt symbol', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.hero__terminal-dollar')?.textContent).toBe('$');
  });

  it('renders three pillars and two CTAs', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.hero__pillar').length).toBe(3);
    expect(el.querySelectorAll('.hero__cta').length).toBe(2);
  });
});
