import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Alert, Box, Button, Card, CardContent, CardMedia, Chip, Grid,
  Skeleton, Snackbar, Typography,
} from '@mui/material'
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined'
import { getProducts } from '../../../services/products'
import type { Product } from '../../types/ProductResponse'
import { cartErrorMessage } from '../../../services/shoppingCart'
import { useAppDispatch } from '../../store/store'
import { addToCart } from '../basket/cartSlice'
import { ink, gold } from '../../../styles/theme'
import { usePageTitle } from '../../lib/usePageTitle'

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

const categoryKeywords: Record<string, string[]> = {
  'Great deals': [],
  iPhone: ['iphone'],
  Android: ['galaxy', 'pixel'],
  iPad: ['ipad'],
  MacBook: ['macbook'],
  'Windows Laptops': ['windows', 'surface'],
  AirPods: ['airpods'],
  'Gaming consoles': ['playstation', 'ps5', 'switch', 'xbox'],
  Smartwatches: ['watch'],
  'Home appliances': ['dyson', 'airwrap', 'purifier'],
  TVs: ['tv', 'hisense', 'qled', 'qned', 'cinebeam', 'probeam', 'monitor', 'lg '],
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[] | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const category = params.get('category') ?? 'Great deals'
  const query = params.get('q')?.trim() ?? ''
  const dispatch = useAppDispatch()
  usePageTitle(query ? `Search: ${query}` : category)

  const visible = useMemo(() => {
    if (!products) return []
    const keys = categoryKeywords[category] ?? []
    if (keys.length === 0) return products
    return products.filter(p => keys.some(k => p.name.toLowerCase().includes(k)))
  }, [products, category])

  const handleAdd = async (product: Product) => {
    try {
      await dispatch(addToCart(product.id)).unwrap()
      setNotice(`${product.name} added to cart`)
    } catch (error) {
      setNotice(cartErrorMessage(error, `Could not add ${product.name}`))
    }
  }

  useEffect(() => {
    setProducts(null)
    getProducts(query || undefined)
      .then(setProducts)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unable to load products')
      })
  }, [query])

  if (error) return <Alert severity="error" sx={{ m: 4 }}>{error}</Alert>

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, pt: 4, maxWidth: 1400, mx: 'auto' }}>
      <Typography variant="h4" sx={{ mb: 0.5 }}>{query ? `Results for “${query}”` : category}</Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        {visible.length} {visible.length === 1 ? 'result' : 'results'} · refurbished · 1-year warranty
      </Typography>

      {products === null ? (
        <Grid container spacing={3}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
              <Skeleton variant="rounded" height={260} />
            </Grid>
          ))}
        </Grid>
      ) : visible.length === 0 ? (
        <Typography>{query ? `No products match “${query}”.` : 'No products in this category yet.'}</Typography>
      ) : (
        <Grid container spacing={3}>
          {visible.map(product => (
            <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <Card
                variant="outlined"
                onClick={() => navigate(`/products/${product.id}`)}
                sx={{ height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer', '&:hover': { boxShadow: 3 } }}
              >
                <Box sx={{ position: 'relative', bgcolor: '#f4f4f6' }}>
                  <CardMedia
                    component="img"
                    image={`/images/${product.imageUrl}`}
                    alt={product.name}
                    sx={{ height: 180, objectFit: 'contain', p: 2 }}
                  />
                  <Chip
                    label="Good"
                    size="small"
                    sx={{ position: 'absolute', top: 12, left: 12, bgcolor: gold, color: ink }}
                  />
                </Box>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, flexGrow: 1 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 15 }}>{product.name}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
                    {product.description}
                  </Typography>
                  <Box sx={{ mt: 'auto', pt: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>From</Typography>
                      <Typography sx={{ fontWeight: 800, fontSize: 18 }}>{formatPrice(product.price)}</Typography>
                    </Box>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<AddShoppingCartOutlinedIcon />}
                      onClick={e => { e.stopPropagation(); handleAdd(product) }}
                    >
                      Add
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Snackbar open={!!notice} autoHideDuration={2500} onClose={() => setNotice('')} message={notice} />
    </Box>
  )
}
