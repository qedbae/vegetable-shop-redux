import ProductList from "./ProductList"
import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import { MantineProvider } from '@mantine/core'
import { Provider } from 'react-redux'
import { store } from '../../store/store'

test('renders products', () => {
    const products = [
        {
        id: 1,
        name: 'Cabbage',
        price: 100,
        image: 'test.png'
        }
    ]

    render(
        <Provider store={store}>
            <MantineProvider>
                <ProductList products={products} loading={false} /> 
            </MantineProvider>
        </Provider>
    )
    const product = screen.getByText(/cabbage/i)
    expect(product).toBeTruthy()
    })

    
test('shows loader when loading', () => {
    render(
        <Provider store={store}>
            <MantineProvider>
                <ProductList products={[]} loading={true} /> 
            </MantineProvider>
        </Provider>
    )
    const product = screen.getAllByTestId('loader')
    expect(product[0]).toBeInTheDocument()
    })