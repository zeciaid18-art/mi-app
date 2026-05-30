import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  // Esta es la ruta de tu JSON Server
  private apiUrl = 'https://6a1a2b85489e4715751aca8d.mockapi.io/productos';

  constructor(private http: HttpClient) { }

  // Método para obtener los termos
  getProductos(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}