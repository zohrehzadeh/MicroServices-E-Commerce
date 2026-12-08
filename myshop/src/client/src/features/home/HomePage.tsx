import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import VerifiedIcon from '@mui/icons-material/Verified'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined'
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined'
import { ink, gold, spacePurple, goldGradient } from '../../../styles/theme'

const categories = [
  { label: 'Great deals', img: '/images/categories/great-deals.png', q: '' },
  { label: 'iPhone', img: '/images/categories/iphone.png', q: 'iphone' },
  { label: 'Android', img: '/images/categories/android.png', q: 'galaxy pixel' },
  { label: 'iPad', img: '/images/categories/ipad.png', q: 'ipad' },
  { label: 'MacBook', img: '/images/categories/macbook.png', q: 'macbook' },
  { label: 'Windows Laptops', img: '/images/categories/windows-laptops.png', q: 'windows' },
  { label: 'AirPods', img: '/images/categories/airpods.png', q: 'airpods' },
  { label: 'Gaming consoles', img: '/images/categories/gaming-consoles.png', q: 'playstation switch xbox' },
  { label: 'Smartwatches', img: '/images/categories/smartwatches.png', q: 'watch' },
  { label: 'Home appliances', img: '/images/categories/home-appliances.png', q: 'dyson' },
  { label: 'TVs', img: '/images/categories/tvs.jpg', q: 'tv' },
]

const promos = [
  { img: '/images/banners/spotify.png', title: 'Holiday hits on us.', body: 'Wrap up 4 free months of Spotify Premium with whatever you buy.', cta: 'Turn it up' },
  { img: '/images/banners/pixel.png', title: 'Gift Pixel and save up to $170.', body: 'Take up to $170 off Google Pixel smartphones that fit right under the tree.', cta: 'Shop now' },
  { img: '/images/banners/airpods-max.png', title: 'Give Mom peace on Earth.', body: 'Make her Christmas merry, bright, and way quieter.', cta: 'Shop AirPods Max' },
  { img: '/images/hero/hero-bundle.png', title: 'The gift they\u2019ll actually use.', body: 'Give a laptop, a phone, or a TV — refurbished, for way less than new.', cta: 'Gift now' },
]

const promise = [
  { icon: <VerifiedIcon />, title: 'Verified refurbishers', body: 'Every seller is vetted and continuously scored on quality.' },
  { icon: <BuildOutlinedIcon />, title: '25-point inspection', body: 'Each device is tested, graded, and restored by pros.' },
  { icon: <ReplayOutlinedIcon />, title: '30-day money back', body: 'Changed your mind? Return it free, no questions asked.' },
  { icon: <LocalShippingOutlinedIcon />, title: 'Free shipping & warranty', body: 'Free delivery and a 1-year warranty on everything.' },
]

const services = [
  { img: '/images/services/backup.png', title: 'Protect your tech', body: 'Get BackUp — protection plans with fast repairs, without complicated claims.', cta: 'Stop worrying' },
  { img: '/images/services/repair.png', title: 'Repair DIY', body: "It's no secret your tech works better and lasts longer if you take care of it.", cta: 'Repair your tech' },
  { img: '/images/services/express-replacement.png', title: 'Express Replacement', body: 'Not happy with your device? We ship your replacement first. For free.', cta: 'Replace device' },
]

const brands = [
  { img: '/images/brands/apple.png', alt: 'Apple' },
  { img: '/images/brands/dyson.png', alt: 'Dyson' },
  { img: '/images/brands/ninja.png', alt: 'Ninja' },
  { img: '/images/brands/shark.png', alt: 'Shark' },
  { img: '/images/brands/hisense.jpg', alt: 'Hisense' },
  { img: '/images/brands/lg.jpg', alt: 'LG' },
]

const reviews = [
  { name: 'Gunnar F.', rating: 5, text: 'The MacBook came in five days, wrapped in a heavy duty box. It looked AMAZING — top was absolutely flawless. Saved a few hundred bucks instead of buying from Apple!', product: 'MacBook Air (2020) 13-inch M1' },
  { name: 'Tashierra N.', rating: 5, text: 'A little skeptical at first but it is in excellent condition. Works well, no lag, came with everything. Definitely cheaper than purchasing brand new.', product: 'PlayStation 5 Slim 1000GB - White' },
  { name: 'Ashlee S.', rating: 5, text: 'Battery health was at 100%! I don\u2019t think this watch has ever been used. 1000/10 will be coming back.', product: 'Apple Watch SE 2 (2022) 44 mm' },
  { name: 'Rubén R.', rating: 5, text: 'Arrived at the expected condition and works great — first great experience after several fiascos elsewhere. 100% recommended.', product: 'Switch 32GB - Red/Blue' },
]

function SectionTitle({ children }: { children: string }) {
  return <Typography variant="h4" sx={{ mb: 3 }}>{children}</Typography>
}

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <Box>
      {/* Hero */}
      <Box sx={{
        mx: { xs: 2, md: 4 }, mt: 3, borderRadius: 4, overflow: 'hidden',
        display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        bgcolor: '#f4f4f6',
      }}>
        <Box sx={{ p: { xs: 4, md: 8 }, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: '-0.03em' }}>
            The perfect tech gift, for less.
          </Typography>
          <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 400 }}>
            Give a laptop, a phone, or a TV — refurbished, for way less than new.
          </Typography>
          <Box>
            <Button variant="contained" size="large" onClick={() => navigate('/products')}>
              Take the hint
            </Button>
          </Box>
        </Box>
        <Box component="img" src="/images/hero/hero-bundle.png" alt="Refurbished devices"
          sx={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 240 }} />
      </Box>

      {/* Category rail */}
      <Box sx={{ px: { xs: 2, md: 4 }, mt: 6, maxWidth: 1400, mx: 'auto' }}>
        <SectionTitle>Shop our most wanted</SectionTitle>
        <Box sx={{
          display: 'grid', gridAutoFlow: 'column', gridAutoColumns: { xs: 160, md: 200 },
          gap: 2, overflowX: 'auto', pb: 1, '&::-webkit-scrollbar': { height: 6 },
          '&::-webkit-scrollbar-thumb': { bgcolor: 'divider', borderRadius: 3 },
        }}>
          {categories.map(c => (
            <Card key={c.label} variant="outlined" sx={{ border: 'none', bgcolor: '#f4f4f6' }}>
              <CardActionArea onClick={() => navigate(`/products?category=${encodeURIComponent(c.label)}`)}>
                <CardMedia component="img" image={c.img} alt={c.label}
                  sx={{ height: 110, objectFit: 'contain', p: 1.5 }} />
                <CardContent sx={{ pt: 0, pb: '12px !important' }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 14, textAlign: 'center' }}>{c.label}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Promo 2-up cards */}
      <Box sx={{ px: { xs: 2, md: 4 }, mt: 6, maxWidth: 1400, mx: 'auto' }}>
        <Grid container spacing={3}>
          {promos.map(p => (
            <Grid key={p.title} size={{ xs: 12, md: 6 }}>
              <Card variant="outlined" sx={{ display: 'flex', border: 'none', bgcolor: '#f4f4f6', height: '100%' }}>
                <CardMedia component="img" image={p.img} alt={p.title}
                  sx={{ width: '45%', objectFit: 'cover' }} />
                <CardContent sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 1, p: 3 }}>
                  <Typography variant="h6">{p.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{p.body}</Typography>
                  <Box><Button variant="contained" size="small" onClick={() => navigate('/products')}>{p.cta}</Button></Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Promise band */}
      <Box sx={{ bgcolor: spacePurple, mt: 8, py: 6, px: { xs: 2, md: 4 }, mx: { xs: 2, md: 4 }, borderRadius: 4, overflow: 'hidden' }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Typography
            variant="h4"
            sx={{
              mb: 3,
              background: goldGradient,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            The my shop Promise: refurbished without the risk
          </Typography>
          <Grid container spacing={4}>
            {promise.map(p => (
              <Grid key={p.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Box sx={{ color: '#fff' }}>
                  <Box sx={{ fontSize: 36, mb: 1, color: gold, '& svg': { fontSize: 36 } }}>{p.icon}</Box>
                  <Typography sx={{ fontWeight: 800, mb: 0.5 }}>{p.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.72)' }}>{p.body}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>

      {/* Services */}
      <Box sx={{ px: { xs: 2, md: 4 }, mt: 6, maxWidth: 1400, mx: 'auto' }}>
        <Grid container spacing={3}>
          {services.map(s => (
            <Grid key={s.title} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardMedia component="img" image={s.img} alt={s.title} sx={{ height: 140, objectFit: 'cover' }} />
                <CardContent>
                  <Typography sx={{ fontWeight: 800, mb: 0.5 }}>{s.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>{s.body}</Typography>
                  <Button variant="text" size="small" sx={{ px: 0, color: ink, fontWeight: 700 }}>{s.cta} →</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Brands */}
      <Box sx={{ px: { xs: 2, md: 4 }, mt: 8, maxWidth: 1400, mx: 'auto' }}>
        <SectionTitle>Top brands, refurbished</SectionTitle>
        <Grid container spacing={3}>
          {brands.map(b => (
            <Grid key={b.alt} size={{ xs: 6, md: 3 }}>
              <Card variant="outlined" sx={{ bgcolor: '#f4f4f6', border: 'none' }}>
                <CardActionArea onClick={() => navigate('/products')}>
                  <CardMedia component="img" image={b.img} alt={b.alt}
                    sx={{ height: 120, objectFit: 'contain', p: 2 }} />
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Reviews */}
      <Box sx={{ px: { xs: 2, md: 4 }, mt: 8, mb: 8, maxWidth: 1400, mx: 'auto' }}>
        <SectionTitle>Don't just take our word for it — see what 17M+ people say</SectionTitle>
        <Box sx={{
          display: 'grid', gridAutoFlow: 'column', gridAutoColumns: { xs: 300, md: 360 },
          gap: 2, overflowX: 'auto', pb: 1,
        }}>
          {reviews.map(r => (
            <Card key={r.name} variant="outlined">
              <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Typography sx={{ fontWeight: 800 }}>{r.name}</Typography>
                <Typography sx={{ color: '#f5a623', letterSpacing: 2 }}>{'★'.repeat(r.rating)}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{r.text}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700 }}>{r.product}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
