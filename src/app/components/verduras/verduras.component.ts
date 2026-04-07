import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-verduras',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './verduras.component.html',
  styleUrls: ['./verduras.component.css']
})
export class VerdurasComponent {
  showCatalog = false;
  showForm = false;
  formSubmitted = false;

  verduras = [
    { nombre: 'Tomate', emoji: '🍅', precio: 900, descripcion: 'Jugoso y maduro' },
    { nombre: 'Zanahoria', emoji: '🥕', precio: 650, descripcion: 'Crujiente y dulce' },
    { nombre: 'Brócoli', emoji: '🥦', precio: 1100, descripcion: 'Rico en fibra' },
    { nombre: 'Pimiento', emoji: '🫑', precio: 1300, descripcion: 'Colorido y fresco' },
    { nombre: 'Lechuga', emoji: '🥬', precio: 500, descripcion: 'Hidratante y ligera' },
    { nombre: 'Maíz', emoji: '🌽', precio: 750, descripcion: 'Dulce y versátil' },
    { nombre: 'Berenjena', emoji: '🍆', precio: 1000, descripcion: 'Suave y cremosa' },
    { nombre: 'Ajo', emoji: '🧄', precio: 400, descripcion: 'Aromático y potente' }
  ];

  form = {
    nombre: '',
    email: '',
    verdurasFavoritas: [] as string[],
    cantidad: 1
  };

  toggleCatalog() {
    this.showCatalog = !this.showCatalog;
  }

  toggleForm() {
    this.showForm = !this.showForm;
    this.formSubmitted = false;
  }

  onVerduraSelect(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.form.verdurasFavoritas = Array.from(select.selectedOptions).map(o => o.value);
  }

  submitForm() {
    console.log('Formulario Verduras:', this.form);
    this.formSubmitted = true;
    alert('¡Solicitud de presupuesto enviada! 🥦');
  }
}
