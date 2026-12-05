import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert, Box, CircularProgress, Table, TableBody, TableCell,
  TableHead, TableRow, Typography,
} from '@mui/material'

import { getOrders, orderErrorMessage } from '../../../services/order'
import type { OrderSummary } from '../../types/orderSummary'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

const formatDate = (iso: string) => {
  const d = new Date(iso)
  return d.getFullYear() > 2000
    ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    : '—'
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()
    getOrders(controller.signal)
      .then(setOrders)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setError(orderErrorMessage(error, 'Unable to load orders'))
        }
      })
    return () => controller.abort()
  }, [])

  if (error) return <Alert severity="error">{error}</Alert>
  if (orders === null) return <CircularProgress aria-label="Loading orders" />
  if (orders.length === 0) return <Typography>No orders yet.</Typography>

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Orders</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Order</TableCell>
            <TableCell>Date</TableCell>
            <TableCell align="right">Total</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map(order => (
            <TableRow
              key={order.id}
              hover
              onClick={() => navigate(`/orders/${order.id}`)}
              sx={{ cursor: 'pointer' }}
            >
              <TableCell>{order.id}</TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>
                {formatDate(order.createdAt)}
              </TableCell>
              <TableCell align="right">{formatPrice(order.totalPrice)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  )
}
