import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Vehiculo = {
  marca: string;
  modelo: string;
  anio: number;
  placas: string;
  estado: string;
};

@Component({
  selector: 'app-vehiculo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehiculo.component.html',
  styleUrls: ['./vehiculo.component.css']
})
export class VehiculoComponent {

  public marca: string = '';
  public modelo: string = '';
  public anio: number = 2022;
  public placas: string = '';
  public estado: string = 'Apagado';

  public nuevosVehiculos: Vehiculo[] = [];

  addVehiculo(): void {
    if (!this.marca.trim() || !this.modelo.trim() || !this.placas.trim()) {
      alert('Faltan datos: Marca, Modelo y Placas son obligatorios.');
      return;
    }

    this.nuevosVehiculos.push({
      marca: this.marca.trim(),
      modelo: this.modelo.trim(),
      anio: this.anio,
      placas: this.placas.trim().toUpperCase(),
      estado: this.estado
    });

    this.marca = '';
    this.modelo = '';
    this.anio = 2022;
    this.placas = '';
    this.estado = 'Apagado';
  }
}
