import { Component } from '@angular/core';
import { FrutasComponent } from './components/frutas/frutas.component';
import { VerdurasComponent } from './components/verduras/verduras.component';
import { FrutosSecosComponent } from './components/frutos-secos/frutos-secos.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { HacerPedidoComponent } from './components/hacer-pedido/hacer-pedido.component';
import { QuejasComponent } from './components/quejas/quejas.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FrutasComponent,
    VerdurasComponent,
    FrutosSecosComponent,
    ContactoComponent,
    HacerPedidoComponent,
    QuejasComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'proyecto1';
}
