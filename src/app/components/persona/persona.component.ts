import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-persona',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './persona.component.html',
  styleUrl: './persona.component.css'
})
export class PersonaComponent {
  nombre = 'Carlos Chávez';
  edad = 25;
  mensaje = '';

  saludar() {
    this.mensaje = `Hola 👋 Soy ${this.nombre} y tengo ${this.edad} años.`;
  }

  limpiar() {
    this.mensaje = '';
  }
}
