import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { TarjetaCredito } from './components/tarjeta-credito/tarjeta-credito';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TarjetaCredito, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
