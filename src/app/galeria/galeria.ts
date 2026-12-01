import { Component, inject } from '@angular/core';
import { RickMorty } from '../servicios/rick-morty';

@Component({
  imports: [],
  selector: 'app-galeria',
  styleUrl: './galeria.css',
  templateUrl: './galeria.html',
})
export class Galeria {
  rickMorty = inject(RickMorty);
}
