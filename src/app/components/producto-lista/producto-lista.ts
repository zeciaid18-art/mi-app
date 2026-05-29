import { Component } from '@angular/core';
import { CarritoService } from '../../services/carrito.service'; // Asegúrate que esta ruta sea correcta

@Component({
  selector: 'app-producto-lista',
  templateUrl: './producto-lista.html',
  styleUrls: ['./producto-lista.css'],
  standalone: true // Asegúrate que sea standalone si usas Angular moderno
})
export class ProductoListaComponent {
  termos = [
    { nombre: 'Termo Brillante', precio: 55.00, img: 'termo-brillante.png' },
    { nombre: 'Termo Corazón', precio: 45.00, img: 'termo-corazon.png' },
    { nombre: 'Termo Floral', precio: 48.00, img: 'termo-floral.png' },
    { nombre: 'Termo Unicornio', precio: 42.00, img: 'termo-unicornio.png' }
  ];

  constructor(public carritoService: CarritoService) {}

  añadir(termo: any) {
    this.carritoService.agregarAlCarrito(termo);
    console.log('Añadido:', termo.nombre);
  }
}