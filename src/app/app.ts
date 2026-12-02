import { Component, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { TarjetaProducto, Producto } from './tarjeta-producto/tarjeta-producto';
import { TarjetaEstudiante } from './tarjeta-estudiante/tarjeta-estudiante';

import { ItemTarea } from './item-tarea/item-tarea';
import { BotonAgua } from './boton-agua/boton-agua';
import { MarcadorAgua } from './marcador-agua/marcador-agua';
import { ListaMercado } from './lista-mercado/lista-mercado';
import { FormularioMercado } from './formulario-mercado/formulario-mercado';
import { FormularioTienda } from './formulario-tienda/formulario-tienda';
import { ListaTienda } from './lista-tienda/lista-tienda';
import { ContadorInvitados } from './contador-invitados/contador-invitados';
import { ListaInvitados } from './lista-invitados/lista-invitados';
import { FormularioInvitado } from './formulario-invitado/formulario-invitado';
import { ContadorHelados } from './contador-helados/contador-helados';
import { MenuHelados } from './menu-helados/menu-helados';
import { FormularioTarea } from './formulario-tarea/formulario-tarea';
import { ListaTarea } from './lista-tarea/lista-tarea';
import { ListaPedidoHelados } from './lista-pedido-helados/lista-pedido-helados';
import { Cronometro } from './cronometro/cronometro';
import { Registro } from './registro/registro';
import { Contacto } from './contacto/contacto';
import { Reserva } from './reserva/reserva';
import { Galeria } from './galeria/galeria';
import { PersonajesResource } from './personajes-resource/personajes-resource';

@Component({
  imports: [
    CurrencyPipe,
    TarjetaProducto,
    TarjetaEstudiante,
    ItemTarea,
    BotonAgua,
    MarcadorAgua,
    ListaMercado,
    FormularioMercado,
    FormularioTienda,
    ListaTienda,
    ListaInvitados,
    ContadorInvitados,
    FormularioInvitado,
    ContadorHelados,
    MenuHelados,
    FormularioTarea,
    ListaTarea,
    ListaPedidoHelados,
    Cronometro,
    Registro,
    Contacto,
    Reserva,
    Galeria,
    PersonajesResource,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('practica-angular');
  mostrar = signal(true);
  verCronometro = signal(true);
  nombre = 'Juan David';
  contador = 0;
  frutas = ['mango', 'fresa', 'banano'];
  productos = [
    { id: 1, nombre: 'Buzo', precio: 20000 },
    { id: 2, nombre: 'Jeans', precio: 50000 },
    { id: 3, nombre: 'Hoodie', precio: 80000 },
  ];
  total = 0;
  estudiantes = [
    { id: 1, nombre: 'Juan', nota: 3.0 },
    { id: 2, nombre: 'Laura', nota: 2.0 },
    { id: 3, nombre: 'Mia', nota: 3.0 },
  ];

  tareas = [
    { id: 1, titulo: 'Lavar', hecha: false },
    { id: 2, titulo: 'Barrer', hecha: false },
    { id: 3, titulo: 'Limpiar', hecha: false },
  ];

  sumar() {
    this.contador++;
  }
  restar() {
    if (this.contador <= 0) return;
    this.contador--;
  }
  reiniciar() {
    this.contador = 0;
  }

  sumarAlTotal(producto: Producto) {
    this.total += producto.precio;
  }

  completar(id: number) {
    const tarea = this.tareas.find((tarea) => tarea.id === id);
    if (!tarea) return; // guardia: ¿existe?
    tarea.hecha = true; // find NO devuelve una copia → cambia la de la lista
  }

  pendientes(): number {
    // ¿Cuantos cumplen algo?
    return this.tareas.filter((tarea) => !tarea.hecha).length;
  }
}
