import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.html',
  styleUrl: './avatar.css',
})
export class AvatarComponent {
  colorFondo = signal<string>('#3498db');
  tamano = signal<number>(150);
  tieneLentes = signal<boolean>(false);
  tipoExpresion = signal<number>(1);
  nombre = signal<string>('Avatar');
  rpm = signal<number>(0);

  get duracionAnimacion(): string {
    return this.rpm() > 0 ? (60 / this.rpm()) + 's' : '0s';
  }

  cambiarRPM(event: Event) {
    const input = event.target as HTMLInputElement;
    this.rpm.set(parseInt(input.value));
  }

  cambiarNombre(event: Event) {
    const input = event.target as HTMLInputElement;
    this.nombre.set(input.value);
  }

  cambiarColor(event: Event) {
    const input = event.target as HTMLInputElement;
    this.colorFondo.set(input.value);
  }
  cambiarTamano(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tamano.set(parseInt(input.value));
  }
  toggleLentes() {
    this.tieneLentes.update(flag => !flag);
  }
  setExpresion(tipo: number) {
    this.tipoExpresion.set(tipo);
  }
}