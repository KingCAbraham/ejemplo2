import { Component } from '@angular/core';

@Component({
  selector: 'app-empresa',
  standalone: true,
  imports: [],
  templateUrl: './empresa.component.html',
  styleUrl: './empresa.component.css'
})
export class EmpresaComponent {
  nombre = 'Mega Abastos';
  giro = 'Centro de distribución (CEDIS)';
  telefono = '477-000-0000';
  activa = true;

  toggleActiva() {
    this.activa = !this.activa;
  }
}
