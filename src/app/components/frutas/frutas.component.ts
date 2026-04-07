import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-frutas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './frutas.component.html',
  styleUrls: ['./frutas.component.css']
})
export class FrutasComponent {
  showCatalog = false;
  showForm = false;
  formSubmitted = false;

  frutas = [
    { nombre: 'Manzana', emoji: '🍎', precio: 1200, descripcion: 'Fresca y crujiente' },
    { nombre: 'Banana', emoji: '🍌', precio: 800, descripcion: 'Rica en potasio' },
    { nombre: 'Naranja', emoji: '🍊', precio: 950, descripcion: 'Vitamina C natural' },
    { nombre: 'Uva', emoji: '🍇', precio: 1800, descripcion: 'Dulce y jugosa' },
    { nombre: 'Fresa', emoji: '🍓', precio: 2200, descripcion: 'Antioxidante natural' },
    { nombre: 'Sandía', emoji: '🍉', precio: 3500, descripcion: 'Refrescante y dulce' },
    { nombre: 'Mango', emoji: '🥭', precio: 2800, descripcion: 'Tropical y aromático' },
    { nombre: 'Piña', emoji: '🍍', precio: 3200, descripcion: 'Digestiva y tropical' }
  ];

  form = {
    nombre: '',
    email: '',
    frutasFavoritas: [] as string[],
    cantidad: 1
  };

  toggleCatalog() {
    this.showCatalog = !this.showCatalog;
  }

  toggleForm() {
    this.showForm = !this.showForm;
    this.formSubmitted = false;
  }

  onFrutaSelect(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.form.frutasFavoritas = Array.from(select.selectedOptions).map(o => o.value);
  }

  submitForm() {
    console.log('Formulario Frutas:', this.form);
    this.formSubmitted = true;
    alert('¡Solicitud de presupuesto enviada! 🍎');
  }
}
