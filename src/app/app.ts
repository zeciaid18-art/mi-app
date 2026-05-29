import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer'; // Corregido: ahora dice FooterComponent

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, FooterComponent], // Corregido: ahora dice FooterComponent
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Termos Pinky';
}