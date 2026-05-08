import { Component } from '@angular/core';
import { ListaComponent } from './lista/lista';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaComponent],
  templateUrl: './app.html'
})
export class App {

}