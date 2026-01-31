import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Calculatorcomponent } from './calculatorcomponent/calculatorcomponent';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Calculatorcomponent,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('calculator');
}
