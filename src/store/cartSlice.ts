import { createSlice } from "@reduxjs/toolkit";
import type { CartItem, Product } from '../types'

type CartState = {
    cart: CartItem[]
}

const initialState: CartState = {
    cart: []
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const { product, count } = action.payload
            if (count <= 0) return
            const isAdded = state.cart.find(item => item.id === product.id)
            if (isAdded) {
                isAdded.count += count
            } else {
                state.cart.push({ ...product, count})
            }
        },
        increaseCount: (state, action) => {
            const item = state.cart.find(item => item.id === action.payload)

            if (item) {
                item.count += 1
            }
        },
        decreaseCount: (state, action) => {
            const item = state.cart.find(item => item.id === action.payload)

            if (item) {
                item.count -= 1
            }

            state.cart = state.cart.filter(item => item.count > 0)
        }
    }
})
export const { addToCart, increaseCount, decreaseCount } = cartSlice.actions
export default cartSlice.reducer
