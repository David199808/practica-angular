import { Component, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RespuestaApi } from '../modelos/personaje-api';

@Component({
  imports: [],
  selector: 'app-personajes-resource',
  styleUrl: './personajes-resource.css',
  templateUrl: './personajes-resource.html',
})
export class PersonajesResource {
  pagina = signal(1);
  personajes = httpResource<RespuestaApi>(
    () => 'https://rickandmortyapi.com/api/character?page=' + this.pagina(),
  );

  siguiente() {
    this.pagina.update((actual) => actual + 1);
  }

  anterior() {
    this.pagina.update((actual) => actual - 1);
  }
}
