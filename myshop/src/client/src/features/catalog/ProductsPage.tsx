import { useEffect, useState } from 'react'
import {
  Alert, Button, CircularProgress, Snackbar, Table, TableBody, TableCell,
  TableHead, TableRow, Typography,
} from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import { getProducts } from '../../../services/products'
import type { Product } from '../../types/ProductResponse'
import { addCartItem, cartErrorMessage } from '../../../services/shoppingCart'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[] | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const handleAdd = async (product: Product) => {
    try {
      await addCartItem(product.id, 1)
      setNotice(`${product.name} added to cart`)
    } catch (error) {
      setNotice(cartErrorMessage(error, `Could not add ${product.name}`))
    }
  }

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unable to load products')
      })
  }, [])

  if (error) return <Alert severity="error">{error}</Alert>
  if (products === null) return <CircularProgress aria-label="Loading products" />

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>Products</Typography>
      {products.length === 0 ? <Typography>No products yet.</Typography> : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map(product => (
              <TableRow key={product.id}>
                <TableCell>
                  <img src={`/images/${product.imageUrl}`} alt={product.name} width={48} height={48} />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell sx={{ color: 'text.secondary' }}>{product.description}</TableCell>
                <TableCell align="right">{formatPrice(product.price)}</TableCell>
                <TableCell align="right">
                  <Button
                    variant="outlined"
                    sx={{
                      borderColor: 'primary.main',
                      '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText', borderColor: 'primary.main' },
                    }}
                    startIcon={<AddShoppingCartIcon />}
                    onClick={() => handleAdd(product)}
                  >
                    Add to Cart
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <Snackbar open={!!notice} autoHideDuration={2500} onClose={() => setNotice('')} message={notice} />
    </>
  )
}
