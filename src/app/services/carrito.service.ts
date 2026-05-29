import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private items: any[] = [];

  agregarAlCarrito(producto: any) {
    this.items.push(producto);
  }

  obtenerItems() {
    return this.items;
  }

  removerUltimo() {
    this.items.pop();
  }
}