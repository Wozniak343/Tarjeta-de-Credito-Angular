import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-tarjeta-credito',
  imports: [ReactiveFormsModule],
  templateUrl: './tarjeta-credito.html',
  styleUrl: './tarjeta-credito.css',
})
export class TarjetaCredito {
  listaTarjetas: any[] = [
    { titular: 'Oscar Cuadros', numeroTarjeta: '1234 5678 9012 3456', fechaExpiracion: '12/26', CVV: '123' },
    { titular: 'Juan Perez', numeroTarjeta: '9876 5432 1098 7654', fechaExpiracion: '11/25', CVV: '456' },
    { titular: 'Maria Lopez', numeroTarjeta: '4567 8901 2345 6789', fechaExpiracion: '10/24', CVV: '789' },
    { titular: 'Carlos Rodriguez', numeroTarjeta: '1111 2222 3333 4444', fechaExpiracion: '09/23', CVV: '000' },
  ];

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      titular: ['', Validators.required],
      numeroTarjeta: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(16)]],
      fechaExpiracion: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(5)]],
      CVV: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(3)]],
    });
  }

  ngOnInit() { }

  agregarTarjeta() {
    console.log(this.form);

    const tarjeta = {
      titular: this.form.get('titular')?.value,
      numeroTarjeta: this.form.get('numeroTarjeta')?.value,
      fechaExpiracion: this.form.get('fechaExpiracion')?.value,
      CVV: this.form.get('CVV')?.value,
    };

    this.listaTarjetas.push(tarjeta);
    this.form.reset();
  }
}
