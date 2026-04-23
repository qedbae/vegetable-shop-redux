import { configureStore } from "@reduxjs/toolkit";
import productReducer from './productSlice'
import uiReducer from './uiSlice'
import cartReducer from './cartSlice'

export const store = configureStore({
    reducer: {
        products: productReducer,
        ui: uiReducer,
        cart: cartReducer
    }
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>