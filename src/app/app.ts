import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsListComponent } from './products/products-list/products-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductsListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ngrx-demo');
}
