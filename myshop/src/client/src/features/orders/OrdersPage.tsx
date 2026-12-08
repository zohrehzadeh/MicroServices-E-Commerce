import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Alert,  CircularProgress, Paper, Table, TableBody, TableCell,
  TableContainer,
  TableHead, TableRow, Typography,
} from '@mui/material'

import { getOrders, orderErrorMessage } from '../../../services/order'
import { usePageTitle } from '../../lib/usePageTitle'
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
  usePageTitle('Orders')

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
      <Typography variant="h5" sx={{ mb: 2, justifyContent: 'center', display: 'flex' }}>Orders</Typography>
         <TableContainer component={Paper} variant="outlined">
          <Table size="medium" >
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Address</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Date</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>Total</TableCell>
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
              <TableCell sx={{ fontWeight: 500 }}>
                {order.firstName} {order.lastName}
              </TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>{order.emailAddress}</TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>{order.addressLine}</TableCell>
              <TableCell sx={{ color: 'text.secondary' }}>
                {formatDate(order.createdAt)}
              </TableCell>
              <TableCell align="right">{formatPrice(order.totalPrice)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        </Table>
        </TableContainer>
    </>
  )
}
