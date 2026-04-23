import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        opened: false
    },
    reducers: {
        openCart: (state) => {
            state.opened = true
        },
        closeCart: (state) => {
            state.opened = false
        }
    }
})

export const { openCart, closeCart } = uiSlice.actions
export default uiSlice.reducer