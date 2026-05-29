import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// Eliminamos la importación de RouterLink de aquí arriba

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule], // Y lo quitamos de esta lista
  templateUrl: './ofertas.html'
})
export class Ofertas {
  productosEnOferta = [
    {
      id: 1,
      nombre: 'Termo Pink Classic',
      precioOriginal: 89.90,
      precioOferta: 59.90,
      imagen: 'assets/images/termo-brillante.jpg',
      descuento: '33% DCTO.'
    },
    {
      id: 2,
      nombre: 'Termo Corazón Special',
      precioOriginal: 109.90,
      precioOferta: 79.90,
      imagen: 'assets/images/termo-corazon.jfif',
      descuento: '27% DCTO.'
    },
    {
      id: 3,
      nombre: 'Termo Unicorn Magic',
      precioOriginal: 120.00,
      precioOferta: 85.00,
      imagen: 'assets/images/termo-unicornio.jfif',
      descuento: '29% DCTO.'
    }
  ];
}