import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AppBar, Badge, Box, Button, IconButton, InputBase,
  Menu, MenuItem, Toolbar, Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import { ink, lime, limeDark } from '../../styles/theme'
import { useAppSelector } from '../store/store'
import { selectCartCount } from '../features/basket/cartSlice'
import { getStorefront, type ServiceLink } from '../../services/storefront'

const fallbackServiceLinks: ServiceLink[] = [
  { label: 'Protect your tech', description: 'BackUp protection plans', url: '/services/protection' },
  { label: 'Repair DIY', description: 'Repair and care guides', url: '/services/repair' },
  { label: 'Express Replacement', description: 'Replacement shipped first, free', url: '/services/express-replacement' },
]

const fallbackCategories = [
  'Great deals', 'iPhone', 'Android', 'iPad', 'MacBook',
  'Windows Laptops', 'AirPods', 'Gaming consoles', 'Smartwatches', 'Home appliances', 'TVs',
]

export default function Header() {
  const navigate = useNavigate()
  const itemCount = useAppSelector(selectCartCount)
  const [servicesAnchor, setServicesAnchor] = useState<HTMLElement | null>(null)
  const [categories, setCategories] = useState(fallbackCategories)
  const [serviceLinks, setServiceLinks] = useState(fallbackServiceLinks)

  useEffect(() => {
    const controller = new AbortController()
    getStorefront(controller.signal)
      .then(content => {
        setCategories(content.categories)
        setServiceLinks(content.services)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  return (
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
            onClick={() => { setServicesAnchor(null); navigate(s.url) }}
            sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{s.label}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>{s.description}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  )
}
