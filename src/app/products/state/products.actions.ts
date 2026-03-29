import { createAction, createActionGroup, props } from "@ngrx/store";
import { Product } from "../product.model";

export const productPageOpened = createAction('[Product Page] opened');
export const productsLoadedSuccess = createActionGroup({
  source: 'Product  API',
  events: {
    productsFetchedSuccess: props<{products: Product[]}>(),
    productsFetchedFailure: props<{error: string}>()
  }
})