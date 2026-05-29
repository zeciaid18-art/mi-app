import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html'
})
export class Navbar {
  
  constructor(private router: Router) {}

  // Este "get" mágico evalúa el LocalStorage en tiempo real
  get estaLogueado(): boolean {
    return localStorage.getItem('usuarioLogueado') === 'true';
  }

  cerrarSesion() {
    localStorage.removeItem('usuarioLogueado');
    localStorage.removeItem('nombreUsuario');
    this.router.navigate(['/']); 
  }
}