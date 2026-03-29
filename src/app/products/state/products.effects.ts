import { Actions, createEffect, ofType } from "@ngrx/effects";
import { ProductsService } from "../products.service";
import { inject } from "@angular/core";
import { productPageOpened, productsLoadedSuccess } from "./products.actions";
import { catchError, concatMap, map, of } from "rxjs";

export const fetchProducts$ = createEffect(
 (actions$ = inject(Actions), productsService = inject(ProductsService)) => {
                  return actions$.pipe(
      ofType(productPageOpened),
      concatMap(() =>
        productsService.getProducts().pipe(
          map((products) =>
            productsLoadedSuccess.productsFetchedSuccess({ products })
          ),
          catchError((error) =>
            of(productsLoadedSuccess.productsFetchedFailure({ error: error.message }))
          )
        )
      )
    );
  },
 {functional: true}
)