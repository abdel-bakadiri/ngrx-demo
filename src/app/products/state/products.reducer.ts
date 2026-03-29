import { createReducer, on } from "@ngrx/store"
import { Product, ProductStatus } from "../product.model"
import { productPageOpened, productsLoadedSuccess } from "./products.actions"
export interface ProductState  {
  products: Product[],
  status: ProductStatus
}
export const initialState: ProductState = {
  products: [],
  status: {type: 'idle'}
}
export const productsReducer = createReducer(
  initialState,
  on(productPageOpened, (state) => ({
    ...state,
    status: { type: 'loading'}
  })),
  on(productsLoadedSuccess.productsFetchedSuccess, (state, {products}) => ({
    ...state,
    products: products,
    status: { type: 'loaded'}
  })),
  on(productsLoadedSuccess.productsFetchedFailure, (state, {error}) =>
    ({
      ...state,
      products: [],
      status: { type : 'error', message: error}
    })
  )

)