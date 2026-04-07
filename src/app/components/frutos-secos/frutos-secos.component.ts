import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-frutos-secos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './frutos-secos.component.html',
  styleUrls: ['./frutos-secos.component.css']
})
export class FrutosSecosComponent {
  showCatalog = false;
  showForm = false;
  formSubmitted = false;

  frutosSecos = [
    { nombre: 'Almendras', emoji: '🌰', precio: 4500, descripcion: 'Tostadas y crujientes' },
    { nombre: 'Nueces', emoji: '🥜', precio: 5200, descripcion: 'Omega-3 natural' },
    { nombre: 'Castañas', emoji: '🌰', precio: 3800, descripcion: 'Dulces y suaves' },
    { nombre: 'Pistachos', emoji: '🟢', precio: 6500, descripcion: 'Salados premium' },
    { nombre: 'Avellanas', emoji: '🤎', precio: 4200, descripcion: 'Sabor intenso' },
    { nombre: 'Cacahuetes', emoji: '🥜', precio: 2800, descripcion: 'Clásico y versátil' },
    { nombre: 'Anacardos', emoji: '🏵️', precio: 5800, descripcion: 'Cremosos y suaves' },
    { nombre: 'Mix Premium', emoji: '✨', precio: 7200, descripcion: 'Selección especial' }
  ];

  form = {
    nombre: '',
    email: '',
    frutosSecFavoritos: [] as string[],
    cantidad: 1
  };

  toggleCatalog() {
    this.showCatalog = !this.showCatalog;
  }

  toggleForm() {
    this.showForm = !this.showForm;
    this.formSubmitted = false;
  }

  onFrutoSecoSelect(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.form.frutosSecFavoritos = Array.from(select.selectedOptions).map(o => o.value);
  }

  submitForm() {
    console.log('Formulario Frutos Secos:', this.form);
    this.formSubmitted = true;
    alert('¡Solicitud de presupuesto enviada! 🌰');
  }
}
