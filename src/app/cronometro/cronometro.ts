import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cronometro',
  styleUrl: './cronometro.css',
  templateUrl: './cronometro.html',
})
export class Cronometro implements OnInit, OnDestroy {
  segundos = signal(0);
  intervalo?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.intervalo = setInterval(() => {
      this.segundos.update((s) => s + 1);
      console.log('tic', this.segundos());
    }, 1000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalo);
  }
}
