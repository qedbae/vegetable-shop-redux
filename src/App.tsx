import ProductList from './components/ProductList/ProductList'
import { useEffect } from 'react'
import Header from './components/Header/Header'
import { Text } from '@mantine/core'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './store/productSlice'
import type { AppDispatch } from './store/store'
import type { RootState } from './store/store'

function App() {

  const dispatch = useDispatch<AppDispatch>()
  const { products, loading } = useSelector((state: RootState) => state.products)
  
  useEffect(() => {
      dispatch(fetchProducts())
  }, [dispatch])

      return (
        <div>
          <Header 
          />
          <div>
            <Text fz={32} fw={600} py={28} pl={200}
            style={{
              backgroundColor: '#E9ECEF',
              }}>
              Catalog
            </Text>
            <ProductList
            products={products}
            loading={loading}
            />
          </div>
        </div>
      )
}

export default App
