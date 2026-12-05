import { useEffect, useState } from 'react'
import {
  Alert, Box, Button, Paper, Skeleton, Snackbar, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography,
} from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import { getProducts } from '../../../services/products'
import type { Product } from '../../types/ProductResponse'
import { cartErrorMessage } from '../../../services/shoppingCart'
import { useAppDispatch } from '../../store/store'
import { addToCart } from '../basket/cartSlice'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[] | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const dispatch = useAppDispatch()

  const handleAdd = async (product: Product) => {
    try {
      await dispatch(addToCart(product.id)).unwrap()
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
  if (products === null) return <Skeleton variant="rounded" height={320} />

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Products</Typography>
      {products.length === 0 ? <Typography>No products yet.</Typography> : (
        <TableContainer component={Paper} variant="outlined">
          <Table size="small" stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Image</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Price</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map(product => (
                <TableRow
                  key={product.id}
                  hover
                  sx={{ '&:last-child td': { borderBottom: 0 } }}
                >
                  <TableCell>
                    <img
                      src={`/images/${product.imageUrl}`}
                      alt={product.name}
                      width={48}
                      height={48}
                      style={{ borderRadius: 8, objectFit: 'cover', display: 'block' }}
                    />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{product.name}</TableCell>
                  <TableCell sx={{ color: 'text.secondary', maxWidth: 420 }}>
                    <Typography variant="body2" sx={{ color: 'inherit' }} noWrap>
                      {product.description}
                    </Typography>
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    {formatPrice(product.price)}
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      variant="outlined"
                      size="small"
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
        </TableContainer>
      )}
      <Snackbar open={!!notice} autoHideDuration={2500} onClose={() => setNotice('')} message={notice} />
    </Box>
  )
}
