import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Typewriter } from './typewriter.directive';

@Component({
  imports: [Typewriter],
  standalone: true,
  template: '<span appTypewriter [words]="words" prefix="engineer "></span>',
})
class Host {
  words = ['--security', '--performance'];
}

describe('Typewriter', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Host],
    }).compileComponents();
    fixture = TestBed.createComponent(Host);
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
  });

  const text = () => fixture.nativeElement.querySelector('span')!.textContent;

  function setReducedMotion(matches: boolean): void {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (media: string) => ({
        matches,
        media,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  }

  it('shows the first word statically for reduced-motion users', () => {
    setReducedMotion(true);
    fixture.detectChanges();
    expect(text()).toBe('engineer --security');
  });

  it('types the prefix and the first word', () => {
    vi.useFakeTimers();
    setReducedMotion(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(2100);
    expect(text()).toBe('engineer --security');
  });

  it('erases the word and advances to the next', () => {
    vi.useFakeTimers();
    setReducedMotion(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(5000);
    expect(text()).not.toContain('security');
    expect(text()).toMatch(/^engineer --/);
  });
});
