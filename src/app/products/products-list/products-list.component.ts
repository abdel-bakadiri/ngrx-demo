import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { ProductsService } from '../products.service';
import { productPageOpened } from '../state/products.actions';
import { selectProducts, selectProductsCount, selectProductsStatus } from '../state/products.selectors';

@Component({
    selector: 'products-list',
    templateUrl: 'products-list.component.html',
    styleUrls: ['products-list.component.scss'],
    imports:[CommonModule]
})
export class ProductsListComponent implements OnInit {
    // status = signal<ProductStatus>({type: 'idle'});
    private store = inject(Store);
    // we can use this if we want not to use signal
    // products$ = this.store.select(selectProducts);
    // if we want use signal use this:
    products = this.store.selectSignal(selectProducts);
    status = this.store.selectSignal(selectProductsStatus);
    productCount = this.store.selectSignal(selectProductsCount);
    constructor(private productService: ProductsService){
    }
    ngOnInit() {
       this.store.dispatch(productPageOpened());
    }

}


