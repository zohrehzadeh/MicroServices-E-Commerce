import { useState, useEffect } from 'react'
import './App.css'
import type { ProductResponse } from './types/ProductResponse'
import { getProducts } from '../services/products'

function App() {
  const [products, setProducts] = useState<ProductResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    setLoading(true)
    getProducts()
      .then((data: ProductResponse[]) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err: Error) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <main>
      <h1>My Shop</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {products && products.length === 0 ? <p>No products yet.</p> : (
        <ul>
          {products?.map((product) => (
            <li key={product.id}>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p>
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                }).format(product.price)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
