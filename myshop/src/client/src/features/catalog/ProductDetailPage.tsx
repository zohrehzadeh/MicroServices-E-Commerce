import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Alert, Box, Breadcrumbs, Button, Chip, Divider, Grid, IconButton,
  Link, Paper, Skeleton, Snackbar, Typography,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined'
import { getProduct } from '../../../services/products'
import { cartErrorMessage } from '../../../services/shoppingCart'
import type { Product } from '../../types/ProductResponse'
import { useAppDispatch } from '../../store/store'
import { addToCart } from '../basket/cartSlice'
import { ink, gold } from '../../../styles/theme'
import { usePageTitle } from '../../lib/usePageTitle'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [product, setProduct] = useState<Product | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [qty, setQty] = useState(1)
  usePageTitle(product?.name)

  useEffect(() => {
    if (!id) return
    getProduct(id)
      .then(setProduct)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unable to load product')
      })
  }, [id])

  const handleAdd = async () => {
    if (!product) return
    try {
      for (let i = 0; i < qty; i++) await dispatch(addToCart(product.id)).unwrap()
      setNotice(`${product.name} added to cart`)
    } catch (err) {
      setNotice(cartErrorMessage(err, `Could not add ${product.name}`))
    }
  }

  if (error) return <Alert severity="error" sx={{ m: 4 }}>{error}</Alert>

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, pt: 4, maxWidth: 1200, mx: 'auto' }}>
      <Breadcrumbs sx={{ mb: 3, fontSize: 13 }}>
        <Link underline="hover" color="text.secondary" onClick={() => navigate('/')} sx={{ cursor: 'pointer' }}>Home</Link>
        <Link underline="hover" color="text.secondary" onClick={() => navigate('/products')} sx={{ cursor: 'pointer' }}>Products</Link>
        <Typography sx={{ color: 'text.primary', fontSize: 13 }}>{product?.name ?? '…'}</Typography>
      </Breadcrumbs>

      {!product ? (
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 6 }}><Skeleton variant="rounded" height={420} /></Grid>
          <Grid size={{ xs: 12, md: 6 }}><Skeleton variant="rounded" height={420} /></Grid>
        </Grid>
      ) : (
        <>
          <Grid container spacing={5}>
            {/* Image */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper variant="outlined" sx={{ bgcolor: '#f4f4f6', border: 'none', p: 3, display: 'flex', justifyContent: 'center' }}>
                <Box
                  component="img"
                  src={`/images/${product.imageUrl}`}
                  alt={product.name}
                  sx={{ maxWidth: '100%', maxHeight: 420, objectFit: 'contain' }}
                />
              </Paper>
            </Grid>

            {/* Info */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Chip label="Condition: Good" size="small" sx={{ bgcolor: gold, color: ink, mb: 1.5 }} />
              <Typography variant="h4" sx={{ mb: 1 }}>{product.name}</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
                {formatPrice(product.price)}
                <Typography component="span" variant="body2" sx={{ color: 'text.secondary', ml: 1.5, textDecoration: 'line-through' }}>
                  {formatPrice(Math.round(product.price * 1.6))}
                </Typography>
              </Typography>

              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3 }}>
                {product.description}
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <VerifiedOutlinedIcon fontSize="small" sx={{ color: 'success.main' }} />
                  In stock · 1-year warranty included
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocalShippingOutlinedIcon fontSize="small" /> Free delivery
                </Typography>
                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ReplayOutlinedIcon fontSize="small" /> 30-day money-back guarantee
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid', borderColor: 'divider', borderRadius: 999 }}>
                  <IconButton size="small" onClick={() => setQty(q => Math.max(1, q - 1))}><RemoveIcon fontSize="small" /></IconButton>
                  <Typography sx={{ minWidth: 32, textAlign: 'center', fontWeight: 700 }}>{qty}</Typography>
                  <IconButton size="small" onClick={() => setQty(q => q + 1)}><AddIcon fontSize="small" /></IconButton>
                </Box>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<ShoppingCartOutlinedIcon />}
                  onClick={handleAdd}
                >
                  Add to cart
                </Button>
              </Box>

              <Typography variant="caption" sx={{ display: 'block', mt: 3, color: 'text.secondary' }}>
                SKU · {product.id.slice(0, 8).toUpperCase()}
              </Typography>
            </Grid>
          </Grid>

          {/* Details band */}
          <Divider sx={{ my: 5 }} />
          <Typography variant="h5" sx={{ mb: 2 }}>Details</Typography>
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Grid container spacing={2}>
              {[
                ['Condition', 'Refurbished — Good'],
                ['Warranty', '1 year, included'],
                ['Returns', '30 days, free'],
                ['Delivery', 'Free, 3–5 business days'],
                ['Tested', '25-point inspection passed'],
                ['What is refurbished?', 'Professionally restored, fully functional'],
              ].map(([k, v]) => (
                <Grid key={k} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>{k}</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{v}</Typography>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </>
      )}

      <Snackbar open={!!notice} autoHideDuration={2500} onClose={() => setNotice('')} message={notice} />
    </Box>
  )
}
