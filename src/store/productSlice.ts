import { createSlice, createAsyncThunk,  } from "@reduxjs/toolkit";
import type { Product } from '../types'

export const fetchProducts = createAsyncThunk<
    Product[],
    void,
    { rejectValue: string} 
    >(
    'products/fetchProducts',
    async (_, {rejectWithValue}) => {
        try {
        const res = await fetch ('https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json')
        
        if (!res.ok) {
            throw new Error('Server Error')
        }
        
        const data = await res.json()
        return data
        
        } catch(error: any) {
            return rejectWithValue(error.message)
        }  
    }
)

const productsSlice = createSlice({
    name: 'products',
    initialState: {
        products: [] as Product[],
        loading: true,
        error: null as string | null
    },
    reducers:{},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.products = action.payload
                state.loading = false
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
    }
})

export default productsSlice.reducer