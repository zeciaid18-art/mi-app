import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PedidosService } from '../../services/pedidos.service';

@Component({
  selector: 'app-mi-cuenta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mi-cuenta.html'
})
export class MiCuenta {
  // Inyectamos el servicio
  private pedidosService = inject(PedidosService);

  // Leemos los pedidos reales del servicio
  pedidos = this.pedidosService.obtenerPedidos();

  // (Mantenemos el usuario estático por ahora hasta que hagamos el Login)
  // Datos del usuario logueado
  usuario = {
    nombre: 'Zecia Keren Ipanaque', // Nombre actualizado aquí
    email: 'zecia.ipanaque@ejemplo.com',
    telefono: '+51 987 654 321',
    direccion: 'Lima, Perú'
  };
  probarAgregarPedido() {
    const nuevo = { 
      id: '#' + Math.floor(Math.random() * 9000 + 1000), 
      fecha: '28 May 2026', 
      total: 95.00, 
      estado: 'Procesando' 
    };
    this.pedidosService.agregarPedido(nuevo);
  }
}