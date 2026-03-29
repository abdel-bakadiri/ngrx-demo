import { Component, inject, OnInit, signal } from '@angular/core';
import { Product, ProductStatus } from '../product.model';
import { ProductsService } from '../products.service';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { productPageOpened, productsLoadedSuccess } from '../state/products.actions';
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
    // productsCount = this.store.selectSignal(selectProductsCount);
    // status = this.store.selectSignal(selectProductsStatus);
    constructor(private productService: ProductsService){
    }
    // products = signal<Product[]>([]);
    ngOnInit() {
    //    this.productService.getProducts().subscribe({
    //     next: (products) => {
    //         this.products.set(products);
    //         this.status.set({type: 'loaded'});
    //     },
    //     error: (error) => {
    //         this.status.set( {type: 'error', message: error.message })
    //     }
    //    });

       this.store.dispatch(productPageOpened());
    //    this.store.dispatch(productsLoadedSuccess.productsFetchedSuccess());
       this.store.select(state => state).subscribe(state => console.log('app state', state));


    }

}


