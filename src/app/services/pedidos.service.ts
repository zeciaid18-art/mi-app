import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' 
})
export class PedidosService {

  private pedidos = [
    { id: '#1001', fecha: '25 May 2026', total: 149.80, estado: 'Entregado' }
  ];

  obtenerPedidos() {
    return this.pedidos;
  }

  agregarPedido(nuevoPedido: any) {
    this.pedidos.push(nuevoPedido);
  }
}