import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Proveedor = {
  nombre: string;
  telefono: string;
  activo: boolean;
};

@Component({
  selector: 'app-proveedor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proveedor.component.html',
  styleUrl: './proveedor.component.css'
})
export class ProveedorComponent {
  proveedores: Proveedor[] = [
    { nombre: 'Proveedor A', telefono: '477-000-0001', activo: true },
    { nombre: 'Proveedor B', telefono: '477-000-0002', activo: false },
    { nombre: 'Proveedor C', telefono: '477-000-0003', activo: true },
  ];

  activarTodos() {
    this.proveedores = this.proveedores.map(p => ({ ...p, activo: true }));
  }

  toggle(i: number) {
    const copia = [...this.proveedores];
    copia[i] = { ...copia[i], activo: !copia[i].activo };
    this.proveedores = copia;
  }
}
