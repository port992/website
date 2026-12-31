import { Component } from '@angular/core';
import { Hero } from './hero/hero.component';
import { Services } from './services/services.component';
import { Contact } from './contact/contact.component';
import { Divider } from '../../shared/ui/divider/divider';

@Component({
  imports: [Hero, Services, Contact, Divider],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class HomeComponent {}
