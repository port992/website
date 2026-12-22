import { Component } from '@angular/core';
import { Typewriter } from '../../../shared/ui/typewriter/typewriter.directive';

@Component({
  imports: [Typewriter],
  selector: 'app-hero',
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly flags = [
    '--security',
    '--performance',
    '--simplicity',
    '--open-source',
    '--domain-driven',
    '--serverless',
    '--cross-platform',
    '--systems',
    '--test-driven'
  ];
}
