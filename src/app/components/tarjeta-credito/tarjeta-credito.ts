import { Component } from '@angular/core';

@Component({
  selector: 'app-tarjeta-credito',
  imports: [],
  templateUrl: './tarjeta-credito.html',
  styleUrl: './tarjeta-credito.css',
})
export class TarjetaCredito {
  listaTarjetas: any[] = [
    { Titular: 'Oscar Cuadros', Numero: '1234 5678 9012 3456', FechaExpiracion: '12/26', CVV: '123' },
    { Titular: 'Juan Perez', Numero: '9876 5432 1098 7654', FechaExpiracion: '11/25', CVV: '456' },
    { Titular: 'Maria Lopez', Numero: '4567 8901 2345 6789', FechaExpiracion: '10/24', CVV: '789' },
    { Titular: 'Carlos Rodriguez', Numero: '1111 2222 3333 4444', FechaExpiracion: '09/23', CVV: '000' },
  ];

  constructor() { }

  ngOnInit() { }
}
