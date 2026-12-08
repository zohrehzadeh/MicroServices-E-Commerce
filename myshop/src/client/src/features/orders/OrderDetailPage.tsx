import { useEffect, useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  Alert, Button, CircularProgress,  Paper, Table, TableBody,
  TableCell, TableContainer, TableFooter, TableHead, TableRow, Typography,
} from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

import { getOrder, orderErrorMessage } from '../../../services/order'
import type { OrderDetail } from '../../types/order'
import { usePageTitle } from '../../lib/usePageTitle'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

const formatDate = (iso: string) => {
  const d = new Date(iso)
  return d.getFullYear() > 2000
    ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '—'
}

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [order, setOrder] = useState<OrderDetail | null>(null)
  const [error, setError] = useState('')
  usePageTitle(order ? `Order ${order.id.slice(0, 8)}` : 'Order details')

  useEffect(() => {
    if (!id) return
    const controller = new AbortController()
    getOrder(id, controller.signal)
      .then(setOrder)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setError(orderErrorMessage(error, 'Unable to load order'))
        }
      })
    return () => controller.abort()
  }, [id])

  if (error) return <Alert severity="error">{error}</Alert>
  if (order === null) return <CircularProgress aria-label="Loading order" />

  return (
    <>

      <Typography variant="h5" sx={{ mb: 1 }}>Order {order.id}</Typography>
      <Typography sx={{ color: 'text.secondary', mb: 3 }}>
        {order.firstName} {order.lastName} · {order.emailAddress} · {order.addressLine} · {formatDate(order.createdAt)}
      </Typography>

      {order.items.length > 0 && (
        <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Price</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600 }}>Quantity</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Subtotal</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {order.items.map(item => (
                <TableRow key={item.id} hover>
                  <TableCell>{item.productName}</TableCell>
                  <TableCell align="right">{formatPrice(item.price)}</TableCell>
                  <TableCell align="center">{item.quantity}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    {formatPrice(item.price * item.quantity)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3} align="left">
                  <Button
                    component={RouterLink}
                    to="/orders"
                    variant="outlined"
                    startIcon={<ArrowBackIcon />}
                  >
                    Back to orders
                  </Button>
                </TableCell>
                <TableCell colSpan={1} sx={{ fontWeight: 600 }}>
                  Total:&nbsp;&nbsp;{formatPrice(order.totalPrice)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </TableContainer>
      )}
{/* 
      <Divider sx={{ mb: 2 }} />
      <Typography variant="h6" sx={{ textAlign: 'right' }}>
        Total: {formatPrice(order.totalPrice)}
      </Typography>
      <Button
        component={RouterLink}
        to="/orders"
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        sx={{
          mb: 2,
          '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
        }}
      >
        Back to orders
      </Button> */}
    </>
  )
}
