import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-quejas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quejas.component.html',
  styleUrls: ['./quejas.component.css']
})
export class QuejasComponent {
  formSubmitted = false;

  form = {
    nombre: '',
    motivo: 'Producto',
    comentario: ''
  };

  motivos = ['Producto', 'Servicio', 'Entrega', 'Otros'];

  submitQueja() {
    console.log('Queja Recibida:', this.form);
    this.formSubmitted = true;
    setTimeout(() => {
      this.formSubmitted = false;
      this.form = {
        nombre: '',
        motivo: 'Producto',
        comentario: ''
      };
    }, 5000);
  }
}
