import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // 1. Lo importamos aquí arriba

@Component({
  selector: 'app-not-found',
  standalone: true, // Es buena práctica asegurarnos de que sea standalone
  imports: [RouterLink], // 2. Lo agregamos dentro de este arreglo
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {}