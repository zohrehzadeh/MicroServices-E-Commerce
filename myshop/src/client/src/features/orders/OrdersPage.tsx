import { useEffect, useState } from 'react'
import {
  Alert, CircularProgress, Table, TableBody, TableCell,
  TableHead, TableRow, Typography,
} from '@mui/material'

import { getOrders, orderErrorMessage } from '../../../services/order'
import type { OrderSummary } from '../../types/orderSummary'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null)
  const [error, setError] = useState('')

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
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>Orders</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Order</TableCell>
            <TableCell align="right">Total</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map(order => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>
              <TableCell align="right">{formatPrice(order.totalPrice)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
