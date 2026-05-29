import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  // Esta es la ruta de tu JSON Server
  private apiUrl = 'http://localhost:3000/productos';

  constructor(private http: HttpClient) { }

  // Método para obtener los termos
  getProductos(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}