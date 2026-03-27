import { Component, signal } from '@angular/core';
import { ProductStatus } from '../product.model';

@Component({
    selector: 'products-list',
    templateUrl: 'products-list.component.html',
    styleUrls: ['products-list.component.scss']
})
export class ProductsListComponent {
    status = signal<ProductStatus>({type: 'loaded'});

}
