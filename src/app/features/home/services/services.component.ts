import { Component, signal } from '@angular/core';
import { ServiceIconButton } from './service-icon-button/service-icon-button.component';

interface Service {
  number: string;
  icon: 'code' | 'padlock' | 'servers';
  title: string;
  description: string;
  items: string[]; // front face: what we do
  technologies: string[]; // back face: tech we use
}

@Component({
  imports: [ServiceIconButton],
  selector: 'app-services',
  styleUrl: './services.scss',
  templateUrl: './services.html',
})
export class Services {
  protected readonly services: Service[] = [
    {
      number: '01',
      icon: 'code',
      title: 'Development',
      description:
        'Purpose-built websites, web applications and integrations designed around the problem—not the trend.',
      items: [
        'Legacy systems maintenance',
        'Web applications development',
        'APIs development',
        'Test-driven development',
      ],
      technologies: ['.NET', 'Angular', 'WASM', 'Rust', 'AI-guided, human-reviewed'],
    },
    {
      number: '02',
      icon: 'padlock',
      title: 'Security',
      description:
        'Application and infrastructure security, from secure code to hardened configuration.',
      items: [
        'Authentication & Authorization',
        'Security diagnostics',
        'Systems hardening',
        'Security-driven development',
      ],
      technologies: [
        'Firebase',
        'OWASP Top 10 testing',
        'Secure coding practices',
        'AI-guided, human-reviewed',
      ],
    },
    {
      number: '03',
      icon: 'servers',
      title: 'Operations',
      description:
        'Clear, maintainable systems for hosting, deployment and day-to-day operations.',
      items: [
        'Systems automation',
        'Server setup and maintenance',
        'Database setup and maintenance',
        'IaC-driven development',
      ],
      technologies: ['Linux', 'OpenTofu', 'IaC tooling', 'AI-guided, human-reviewed'],
    },
  ];

  protected readonly principles = [
    'Reliability',
    'Security-minded decisions',
    'Maintainability',
    'Clear communication',
  ];

  // Tracks which cards are flipped (by card number) so each flips independently.
  protected readonly flipped = signal<ReadonlySet<string>>(new Set());

  protected toggleFlip(id: string): void {
    this.flipped.update((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  protected isFlipped(id: string): boolean {
    return this.flipped().has(id);
  }
}
