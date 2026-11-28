import { Component } from '@angular/core';
import { Hero } from './hero/hero.component';

@Component({
  imports: [Hero],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class HomeComponent {}