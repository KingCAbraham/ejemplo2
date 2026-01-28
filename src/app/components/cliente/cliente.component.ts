import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cliente } from '../../models/cliente';

@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cliente.component.html',
  styleUrls: ['./cliente.component.css']
})
export class ClienteComponent {

  titulo = 'Componente de Clientes';
  clientes: Cliente[] = [];

  constructor(){
    this.clientes.push(new Cliente('Carlos Chavez', '555-1234', 30, 'M', true));
    this.clientes.push(new Cliente('Ana Gomez', '555-5678', 25, 'F', true));
    this.clientes.push(new Cliente('Luis Perez', '555-8765', 40, 'M', false));
    this.clientes.push(new Cliente('Maria Lopez', '555-4321', 35, 'F', true));
    this.clientes.push(new Cliente('Juan Ruiz', '555-0001', 28, 'M', true));
  }
}
