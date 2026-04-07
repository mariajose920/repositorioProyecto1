import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {
  showForm = false;
  formSubmitted = false;

  form = {
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  };

  toggleForm() {
    this.showForm = !this.showForm;
    this.formSubmitted = false;
  }

  submitForm() {
    console.log('Formulario Contacto:', this.form);
    this.formSubmitted = true;
    alert('¡Consulta enviada exitosamente! 📬');
  }
}
