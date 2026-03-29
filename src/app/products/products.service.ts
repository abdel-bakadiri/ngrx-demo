import { Injectable } from '@angular/core';
import { Product } from './product.model';
import { delay, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private products: Product[] = [
    {id: 1 , name: 'Keyboard', price: 30 },
    {id: 2 , name: 'Mousse', price: 15 },
    {id: 3 , name: 'Laptop', price:40 },
  ]

  getProducts(){
    if(Math.random() < 0.3){
      return throwError(() => new Error('Failed to load products')).pipe(delay(500));
    }
    return of(this.products).pipe(delay(500));
  }
}
