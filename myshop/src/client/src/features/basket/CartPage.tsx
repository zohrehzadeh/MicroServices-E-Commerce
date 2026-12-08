import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert, Box, Button, Card, CardContent, CircularProgress, Divider,
  IconButton, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteIcon from '@mui/icons-material/Delete'

import { cartErrorMessage } from '../../../services/shoppingCart'
import { useAppDispatch, useAppSelector } from '../../store/store'
import { changeItemQuantity, fetchCart, removeItem, selectCart } from './cartSlice'
import { usePageTitle } from '../../lib/usePageTitle'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export default function CartPage() {
  const cart = useAppSelector(selectCart)
  const { status, error: loadError } = useAppSelector(state => state.cart)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  usePageTitle('Cart')

  useEffect(() => {
    void dispatch(fetchCart())
  }, [dispatch])

  const changeQuantity = async (itemId: string, quantity: number) => {
    try {
      await dispatch(changeItemQuantity({ itemId, quantity })).unwrap()
    } catch (error) {
      setError(cartErrorMessage(error, 'Unable to update quantity'))
    }
  }

  const remove = async (itemId: string) => {
    try {
      await dispatch(removeItem(itemId)).unwrap()
    } catch (error) {
      setError(cartErrorMessage(error, 'Unable to remove item'))
    }
  }

  if (error) return <Alert severity="error">{error}</Alert>
  if (status === 'error') return <Alert severity="error">{loadError}</Alert>
  if (cart === null) return <CircularProgress aria-label="Loading cart" />
  if (cart.items.length === 0) return <Typography>Your cart is empty.</Typography>

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
     <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Shopping Cart</Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-start' }}>
        <TableContainer component={Paper} variant="outlined" sx={{ flex: '1 1 560px' }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Price</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600 }}>Quantity</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Subtotal</TableCell>
                <TableCell align="right"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cart.items.map(item => (
                <TableRow key={item.id} hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {item.imageUrl && (
                        <img
                          src={`/images/${item.imageUrl}`}
                          alt={item.productName}
                          width={40}
                          height={40}
                          style={{ borderRadius: 8, objectFit: 'cover' }}
                        />
                      )}
                      {item.productName}
                    </Box>
                  </TableCell>
                  <TableCell align="right">{formatPrice(item.price)}</TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      disabled={item.quantity <= 1}
                      onClick={() => void changeQuantity(item.id, item.quantity - 1)}
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    {item.quantity}
                    <IconButton
                      size="small"
                      disabled={item.quantity >= 100}
                      onClick={() => void changeQuantity(item.id, item.quantity + 1)}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    {formatPrice(item.price * item.quantity)}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => void remove(item.id)} aria-label="Remove item">
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Card variant="outlined" sx={{ flex: '1 1 560px', position: 'sticky', top: 88 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>Order summary</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ color: 'text.secondary' }}>
                Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </Typography>
              <Typography>{formatPrice(cart.total)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ color: 'text.secondary' }}>Shipping</Typography>
              <Typography>Free</Typography>
            </Box>
            <Divider sx={{ my: 1.5 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Total</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {formatPrice(cart.total)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/products')}
              >
                Continue shopping
              </Button>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/checkout')}
              >
                Proceed to checkout
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}
