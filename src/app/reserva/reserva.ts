import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reserva',
  styleUrl: './reserva.css',
  templateUrl: './reserva.html',
})
export class Reserva {
  reserva = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    fecha: new FormControl('', [Validators.required]),
    hora: new FormControl('', [Validators.required]),
    personas: new FormControl('', [Validators.required, Validators.min(1), Validators.max(10)]),
    notas: new FormControl('', []),
  });

  enviar() {
    if (this.reserva.invalid) return;
    const datos = this.reserva.value;
    console.log(datos);
    this.reserva.reset();
  }
}
