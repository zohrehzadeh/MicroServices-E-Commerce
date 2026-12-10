import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Alert, Box, Button, Paper, Table, TableBody, TableCell, TableHead,
  TableRow, TextField, Typography,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import { checkout, createPaymentSession, orderErrorMessage } from '../../../services/order'
import type { CheckoutForm } from '../../../services/order'
import { useAppDispatch, useAppSelector } from '../../store/store'
import { fetchCart, selectCart } from '../basket/cartSlice'
import { usePageTitle } from '../../lib/usePageTitle'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export default function CheckoutPage() {
  const cart = useAppSelector(selectCart)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  usePageTitle('Checkout')
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState<CheckoutForm>({
    firstName: '', lastName: '', emailAddress: '', addressLine: '',
  })

  if (!cart || cart.items.length === 0) {
    return (
       <Box sx={{ display: 'flex', flexDirection: 'column', p: 2 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>CheckOut</Typography>
        <Typography sx={{ mb: 2 }}>Your checkout operation was successfully completed.</Typography>
        <Button component={RouterLink} to="/orders" variant="outlined">
           See Orders
        </Button>
      </Box>
    )
  }

  const set = (field: keyof CheckoutForm) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }))

  const placeOrder = async () => {
    setPlacing(true)
    try {
      const { orderId } = await checkout(form)
      const { url } = await createPaymentSession(orderId)
      await dispatch(fetchCart()).unwrap()
      setPlaced(true)
      window.location.assign(url)
    } catch (error) {
      setError(orderErrorMessage(error, 'Unable to place order'))
    } finally {
      setPlacing(false)
    }
  }

  const valid = form.firstName && form.lastName && form.emailAddress && form.addressLine

  if (placed) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
        <Typography variant="h5" sx={{ mb: 1 }}>Thank you for your order!</Typography>
        <Typography sx={{ color: 'text.secondary', mb: 3 }}>
          Your checkout operation was successfully completed.
        </Typography>
        <Button size="large" variant="contained" sx={{ '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' } }} onClick={() => navigate('/orders')}>
          See Orders
        </Button>
      </Box>
    )
  }

  return (
    <>
      <Typography variant="h5" sx={{ mb: 3 }}>CheckOut</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'flex-start' }}>
        <Box sx={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField label="First Name" required value={form.firstName} onChange={set('firstName')} />
          <TextField label="Last Name" required value={form.lastName} onChange={set('lastName')} />
          <TextField label="Email Address" type="email" required value={form.emailAddress} onChange={set('emailAddress')} />
          <TextField label="Address" required value={form.addressLine} onChange={set('addressLine')} />
          <Button
            variant={valid ? 'contained' : 'outlined'}
            size="large"
            sx={{ alignSelf: 'flex-start' }}
            disabled={placing || !valid}
            onClick={() => void placeOrder()}
          >
            CheckOut
          </Button>
        </Box>

        <Paper variant="outlined" sx={{ flex: '1 1 420px', p: 3 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>Shopping Cart</Typography>
          {/* <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
            User: {cart.userName}
          </Typography> */}
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Price</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600 }}>Quantity</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cart.items.map(item => (
                <TableRow key={item.id}>
                  <TableCell>{item.productName}</TableCell>
                  <TableCell align="right">{formatPrice(item.price)}</TableCell>
                  <TableCell align="center">{item.quantity}</TableCell>
                  <TableCell align="right">{formatPrice(item.price * item.quantity)}</TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={3} align="right" sx={{ fontWeight: 600, borderBottom: 0 }}>
                  Total Price:
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, borderBottom: 0 }}>
                  {formatPrice(cart.total)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <Button
            component={RouterLink}
            to="/cart"
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            sx={{ mt: 2 }}
          >
            Back to Cart
          </Button>
        </Paper>
      </Box>
    </>
  )
}
