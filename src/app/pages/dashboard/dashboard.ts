import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class Dashboard implements OnInit {
  nombreUsuario: string = '';
  constructor(private router: Router) {}
  ngOnInit(): void {
    const usuarioGuardado = localStorage.getItem('nombreUsuario');
  
    if (usuarioGuardado) {
      this.nombreUsuario = usuarioGuardado; 
    } else {
      this.router.navigate(['/login']);
    }
  }
}