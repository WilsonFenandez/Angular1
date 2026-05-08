import {
  Component,
  HostBinding
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.html',
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class ListaComponent {

  @HostBinding('class')
  clase = 'container mt-5';

  titulo = 'Lista Angular';

  items = [
    'Mouse',
    'Teclado',
    'Monitor'
  ];

  agregar(nombre: string) {

    this.items.push(nombre);

  }

}