import ProductCard from "./ProductCard"
import { render, screen } from '@testing-library/react'
import { test, expect, vi } from 'vitest'
import { MantineProvider } from '@mantine/core'
import { fireEvent } from '@testing-library/react'
import { within } from "@testing-library/react"
import { Provider } from "react-redux"
import { store } from '../../store/store'

test('increases count on click "+"', () => {
    const card = {
    id: 1,
    name: 'Cabage',
    price: 100,
    image: 'test.svg'
}

 render(
        <Provider store={store}>
            <MantineProvider>
                <ProductCard {...card}/> 
            </MantineProvider>
        </Provider>
        )
    const productCards = screen.getAllByTestId('product-card')
    const productCard = productCards[productCards.length - 1]

    const increaseButton = screen.getByTestId('increase-btn')

    expect(within(productCard).getByTestId('counter')).toHaveTextContent('1')
    fireEvent.click(increaseButton) 
    expect(within(productCard).getByTestId('counter')).toHaveTextContent('2')
    })


test('decreases count on click "-"',() => {
    const card = {
    id: 1,
    name: 'Cabage',
    price: 100,
    image: 'test.svg'
}

 render(
        <Provider store={store}>
            <MantineProvider>
                <ProductCard {...card}/> 
            </MantineProvider>
        </Provider>
        )

    const productCards = screen.getAllByTestId('product-card')
    const productCard = productCards[productCards.length - 1]

    const decreaseButton = within(productCard).getByTestId('decrease-btn')
    const increaseButton = within(productCard).getByTestId('increase-btn')

    expect(within(productCard).getByTestId('counter')).toHaveTextContent('1')

    fireEvent.click(increaseButton) 
    expect(within(productCard).getByTestId('counter')).toHaveTextContent('2')

    fireEvent.click(decreaseButton) 
    expect(within(productCard).getByTestId('counter')).toHaveTextContent('1')
    })

test('does not change count on click "-" when value = 1', () => {
    const card = {
    id: 1,
    name: 'Cabage',
    price: 100,
    image: 'test.svg'
}

 render(
        <Provider store={store}>
            <MantineProvider>
                <ProductCard {...card}/> 
            </MantineProvider>
        </Provider>
        )
    const productCards = screen.getAllByTestId('product-card')
    const productCard = productCards[productCards.length - 1]

    const decreaseButton = within(productCard).getByTestId('decrease-btn')

    expect(within(productCard).getByTestId('counter')).toHaveTextContent('1')
    fireEvent.click(decreaseButton) 
    expect(within(productCard).getByTestId('counter')).toHaveTextContent('1')
    })

test('adds product to cart on click "Add to card"', () => {

    const card = {
    id: 1,
    name: 'Cabage',
    price: 100,
    image: 'test.svg'
    }
    
    render (
        <Provider store={store}>
            <MantineProvider>
                <ProductCard {...card}/> 
            </MantineProvider>
        </Provider>)

        const productCard = screen.getAllByTestId('product-card')[0]
        
        const addToCartBtn = within(productCard).getByText(/add to cart/i)

        fireEvent.click(addToCartBtn)
        const state = store.getState()

        expect(state.cart.cart.length).toBe(1)
        expect(state.cart.cart[0].id).toBe(1)
    })
        
