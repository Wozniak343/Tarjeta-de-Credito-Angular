import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TarjetaCredito } from './components/tarjeta-credito/tarjeta-credito';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TarjetaCredito],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
