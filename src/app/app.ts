import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cidades } from './cidade-eleitor/cidade-eleitor';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cidades],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('eleitores');
}
