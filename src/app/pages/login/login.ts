import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';     

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],       
  templateUrl: './login.html'
})
export class Login {
  correo: string = '';
  contrasena: string = '';
  mensajeError: string = '';

  constructor(private router: Router) {}
  iniciarSesion() {
    if (this.correo === 'zecia@pinky.com' && this.contrasena === '123456') {
     localStorage.setItem('usuarioLogueado', 'true');
      localStorage.setItem('nombreUsuario', 'Zecia Keren Ipanaque');
      this.router.navigate(['/dashboard']);
    } else {
      this.mensajeError = 'Correo o contraseña incorrectos';
    }
  }
}