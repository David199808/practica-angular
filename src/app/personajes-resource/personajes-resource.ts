import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RespuestaApi } from '../modelos/personaje-api';

@Component({
  imports: [],
  selector: 'app-personajes-resource',
  styleUrl: './personajes-resource.css',
  templateUrl: './personajes-resource.html',
})
export class PersonajesResource {
  personajes = httpResource<RespuestaApi>(() => 'https://rickandmortyapi.com/api/character');
}
