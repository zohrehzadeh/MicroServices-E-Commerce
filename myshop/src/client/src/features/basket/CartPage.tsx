import { useCallback, useEffect, useState } from 'react'
import {
  Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent,
  DialogTitle, IconButton, Snackbar, Table, TableBody, TableCell,
  TableHead, TableRow, TextField, Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteIcon from '@mui/icons-material/Delete'

import { cartErrorMessage, getCart, removeCartItem, updateCartItem } from '../../../services/shoppingCart'
import { checkout, orderErrorMessage } from '../../../services/order'
import type { CheckoutForm } from '../../../services/order'
import type { Cart } from '../../types/cart'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [placing, setPlacing] = useState(false)
  const [form, setForm] = useState<CheckoutForm>({
    firstName: '', lastName: '', emailAddress: '', addressLine: '',
  })

  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      setCart(await getCart(signal))
      setError('')
    } catch (error) {
      if (!signal?.aborted) {
        setError(cartErrorMessage(error, 'Unable to load cart'))
      }
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void load(controller.signal)
    return () => controller.abort()
  }, [load])

  const changeQuantity = async (itemId: string, quantity: number) => {
    try {
      await updateCartItem(itemId, quantity)
      await load()
    } catch (error) {
      setError(cartErrorMessage(error, 'Unable to update quantity'))
    }
  }

  const remove = async (itemId: string) => {
    try {
      await removeCartItem(itemId)
      await load()
    } catch (error) {
      setError(cartErrorMessage(error, 'Unable to remove item'))
    }
  }

  const placeOrder = async () => {
    setPlacing(true)
    try {
      const { orderId } = await checkout(form)
      setCheckoutOpen(false)
      setNotice(`Order ${orderId} placed`)
      await load()
    } catch (error) {
      setError(orderErrorMessage(error, 'Unable to place order'))
    } finally {
      setPlacing(false)
    }
  }

  if (error) return <Alert severity="error">{error}</Alert>
  if (cart === null) return <CircularProgress aria-label="Loading cart" />
  if (cart.items.length === 0) return <Typography>Your cart is empty.</Typography>

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>Shopping Cart</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="center">Quantity</TableCell>
            <TableCell align="right">Subtotal</TableCell>
            <TableCell align="right"></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {cart.items.map(item => (
            <TableRow key={item.id}>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {item.imageUrl && <img src={`/images/${item.imageUrl}`} alt={item.productName} width={40} height={40} />}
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
              <TableCell align="right">{formatPrice(item.price * item.quantity)}</TableCell>
              <TableCell align="right">
                <IconButton size="small" onClick={() => void remove(item.id)} aria-label="Remove item">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2 }}>
        <Typography variant="h6">Total: {formatPrice(cart.total)}</Typography>
        <Button variant="contained" onClick={() => setCheckoutOpen(true)}>Checkout</Button>
      </Box>
      <Dialog open={checkoutOpen} onClose={() => !placing && setCheckoutOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Checkout</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            label="First name" required fullWidth value={form.firstName}
            onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
          />
          <TextField
            label="Last name" required fullWidth value={form.lastName}
            onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
          />
          <TextField
            label="Email" type="email" required fullWidth value={form.emailAddress}
            onChange={e => setForm(f => ({ ...f, emailAddress: e.target.value }))}
          />
          <TextField
            label="Address" required fullWidth value={form.addressLine}
            onChange={e => setForm(f => ({ ...f, addressLine: e.target.value }))}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCheckoutOpen(false)} disabled={placing}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => void placeOrder()}
            disabled={placing || !form.firstName || !form.lastName || !form.emailAddress || !form.addressLine}
          >
            Place order
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={!!notice} autoHideDuration={4000} onClose={() => setNotice('')} message={notice} />
    </>
  )
}
