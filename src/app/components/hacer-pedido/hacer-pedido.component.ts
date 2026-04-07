import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hacer-pedido',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hacer-pedido.component.html',
  styleUrls: ['./hacer-pedido.component.css']
})
export class HacerPedidoComponent {
  showForm = false;
  formSubmitted = false;

  productos = [
    { nombre: '🍎 Manzana (1kg)', valor: 'manzana' },
    { nombre: '🍌 Banana (1kg)', valor: 'banana' },
    { nombre: '🍊 Naranja (1kg)', valor: 'naranja' },
    { nombre: '🥦 Brócoli (1kg)', valor: 'brocoli' },
    { nombre: '🥕 Zanahoria (1kg)', valor: 'zanahoria' },
    { nombre: '🍅 Tomate (1kg)', valor: 'tomate' },
    { nombre: '🌰 Almendras (500g)', valor: 'almendras' },
    { nombre: '🥜 Nueces (500g)', valor: 'nueces' },
    { nombre: '✨ Mix Premium (500g)', valor: 'mix-premium' }
  ];

  form = {
    producto: '',
    cantidad: 1,
    direccion: '',
    nombre: '',
    email: '',
    notas: ''
  };

  toggleForm() {
    this.showForm = !this.showForm;
    this.formSubmitted = false;
  }

  submitForm() {
    console.log('Pedido:', this.form);
    this.formSubmitted = true;
    alert('¡Pedido confirmado exitosamente! 🛒');
  }
}
