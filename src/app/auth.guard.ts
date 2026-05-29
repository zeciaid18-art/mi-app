import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const estaLogueado = localStorage.getItem('usuarioLogueado');

  if (estaLogueado === 'true') {
    return true; 
  } else {
    router.navigate(['/']); 
    return false; 
  }
};