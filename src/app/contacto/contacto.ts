import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-contacto',
  styleUrl: './contacto.css',
  templateUrl: './contacto.html',
})
export class Contacto {
  contacto = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    celular: new FormControl('', [Validators.required, Validators.pattern(/^3\d{9}$/)]),
    motivo: new FormControl('', [Validators.required]),
    mensaje: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });

  enviar() {
    if (this.contacto.invalid) return;
    const datos = this.contacto.value;
    console.log(datos);
    this.contacto.reset();
  }
}
