import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmpresaComponent } from '../empresa/empresa.component';
import { PersonaComponent } from '../persona/persona.component';
import { ProveedorComponent } from '../proveedor/proveedor.component';  
import { VehiculoComponent } from '../vehiculo/vehiculo.component';
import { ClienteComponent } from '../cliente/cliente.component';
@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [CommonModule, EmpresaComponent, PersonaComponent, ProveedorComponent, VehiculoComponent, ClienteComponent],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css'
})
export class ProductoComponent {

}
