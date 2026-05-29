import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tienda',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tienda.html'
})
export class Tienda {
  // Catálogo completo de productos
  productos = [
    {
      id: 1,
      nombre: 'Termo Pink Classic',
      precio: 89.90,
      imagen: 'assets/images/termo-brillante.jpg',
      categoria: 'Clásicos'
    },
    {
      id: 2,
      nombre: 'Termo Corazón Special',
      precio: 109.90,
      imagen: 'assets/images/termo-corazon.jfif',
      categoria: 'Especiales'
    },
    {
      id: 3,
      nombre: 'Termo Unicorn Magic',
      precio: 120.00,
      imagen: 'assets/images/termo-unicornio.jfif',
      categoria: 'Infantil'
    },
    {
      id: 4,
      nombre: 'Termo Floral Spring',
      precio: 95.00,
      imagen: 'assets/images/termo-floral.webp',
      categoria: 'Diseño'
    }
  ];
}