import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AppBar, Badge, Box, Button, Divider, IconButton, InputBase,
  Menu, MenuItem, Toolbar, Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import { ink, lime, limeDark } from '../../styles/theme'
import { useAppSelector } from '../store/store'
import { selectCartCount } from '../features/basket/cartSlice'

const serviceLinks = [
  { label: 'Protect your tech', desc: 'BackUp protection plans', to: '/services/protection' },
  { label: 'Repair DIY', desc: 'Repair and care guides', to: '/services/repair' },
  { label: 'Express Replacement', desc: 'Replacement shipped first, free', to: '/services/express-replacement' },
]

const categories = [
  'Great deals', 'iPhone', 'Android', 'iPad', 'MacBook',
  'Windows Laptops', 'AirPods', 'Gaming consoles', 'Smartwatches', 'Home appliances', 'TVs',
]

const footerColumns: { title: string; links: string[] }[] = [
  { title: 'About us', links: ['Who are we?', 'The Alex Market Promise', 'Jobs', 'Press'] },
  { title: 'Customer care', links: ['Help center', 'Track my order', '30-day returns', 'Warranty'] },
  { title: 'Services', links: ['Student offer', 'BackUp protection', 'Repair your tech', 'Express Replacement'] },
  { title: 'Top categories', links: ['iPhone', 'MacBook', 'iPad', 'AirPods', 'Gaming consoles'] },
]

export default function AppLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const itemCount = useAppSelector(selectCartCount)
  const [servicesAnchor, setServicesAnchor] = useState<HTMLElement | null>(null)

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Main header */}
      <AppBar position="sticky" elevation={0}
        sx={{ bgcolor: '#fff', color: ink, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar sx={{ gap: 3, px: { xs: 2, md: 4 } }}>
          {/* Left — logo */}
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
            <Typography
              variant="h5"
              onClick={() => navigate('/')}
              sx={{ fontWeight: 900, letterSpacing: '-0.03em', cursor: 'pointer', whiteSpace: 'nowrap', userSelect: 'none' }}
            >
              my shop<Box component="span" sx={{ color: limeDark }}>.</Box>
            </Typography>
          </Box>

          {/* Center — search */}
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 1,
            bgcolor: '#f4f4f6', borderRadius: 999, px: 2, py: 0.5,
            width: { xs: 220, sm: 360, md: 520 },
          }}>
            <SearchIcon sx={{ color: 'text.secondary' }} />
            <InputBase placeholder="Search refurbished tech" fullWidth sx={{ fontSize: 14 }} />
          </Box>

          {/* Right — actions */}
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'flex-end' }}>
            <IconButton onClick={() => navigate('/orders')} title="Orders">
              <ReceiptLongOutlinedIcon />
            </IconButton>
            <IconButton title="Account">
              <PersonOutlineOutlinedIcon />
            </IconButton>
            <IconButton onClick={() => navigate('/cart')} title="Cart">
              <Badge badgeContent={itemCount} sx={{ '& .MuiBadge-badge': { bgcolor: limeDark, color: ink, fontWeight: 700 } }}>
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>

        {/* Category nav */}
        <Box sx={{
          display: 'flex', gap: 0.5, px: { xs: 2, md: 4 }, pb: 1,
          overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' },
        }}>
          {categories.map(c => (
            <Button
              key={c}
              size="small"
              onClick={() => navigate(`/products?category=${encodeURIComponent(c)}`)}
              sx={{ color: ink, fontWeight: 600, fontSize: 13, whiteSpace: 'nowrap', '&:hover': { bgcolor: lime } }}
            >
              {c}
            </Button>
          ))}
          <Button
            size="small"
            onClick={e => setServicesAnchor(e.currentTarget)}
            sx={{ color: ink, fontWeight: 700, fontSize: 13, whiteSpace: 'nowrap', '&:hover': { bgcolor: lime } }}
          >
            Services ▾
          </Button>
        </Box>
        <Menu
          anchorEl={servicesAnchor}
          open={!!servicesAnchor}
          onClose={() => setServicesAnchor(null)}
          slotProps={{ paper: { sx: { mt: 1, borderRadius: 1, minWidth: 260 } } }}
        >
          {serviceLinks.map(s => (
            <MenuItem
              key={s.label}
              onClick={() => { setServicesAnchor(null); navigate(s.to) }}
              sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{s.label}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>{s.desc}</Typography>
            </MenuItem>
          ))}
        </Menu>
      </AppBar>

      {/* Page content */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ bgcolor: '#f4f4f6', mt: 6, pt: 6, pb: 4, px: { xs: 2, md: 4 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 4 }}>
          {footerColumns.map(col => (
            <Box key={col.title}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5 }}>{col.title}</Typography>
              {col.links.map(l => (
                <Typography key={l} sx={{ fontSize: 13, color: 'text.secondary', mb: 0.75, cursor: 'pointer', '&:hover': { color: ink } }}>
                  {l}
                </Typography>
              ))}
            </Box>
          ))}
        </Box>
        <Divider sx={{ my: 3 }} />
        <Typography sx={{ textAlign: 'center', fontSize: 12, color: 'text.secondary' }}>
          my shop — refurbished tech that's better for the planet.
        </Typography>
      </Box>
    </Box>
  )
}
