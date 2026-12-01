import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PersonajeApi, RespuestaApi } from '../modelos/personaje-api';
import { map } from 'rxjs';
import { Personaje } from '../modelos/personaje';

@Service()
export class RickMorty {
  http = inject(HttpClient);

  personajes = toSignal(this.obtenerPersonajes(), { initialValue: [] });

  obtenerPersonajes() {
    return this.http
      .get<RespuestaApi>('https://rickandmortyapi.com/api/character')
      .pipe(map((respuesta) => respuesta.results.map((personaje) => this.convertir(personaje))));
  }

  convertir(p: PersonajeApi): Personaje {
    return {
      id: p.id,
      nombre: p.name,
      estado: p.status,
      especie: p.species,
      genero: p.gender,
      imagen: p.image,
    };
  }
}
