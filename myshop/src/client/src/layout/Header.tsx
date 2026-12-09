import { AppBar, Toolbar, Typography, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { SearchInput, IconButtonWithBadge } from '../components/ui'
import { CategoryNav } from '../features/catalog/components/CategoryNav'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import { ink, limeDark } from '../../styles/theme'
import { useAppSelector } from '../store/store'
import { selectCartCount } from '../features/basket/cartSlice'

export default function Header() {
  const navigate = useNavigate()
  const itemCount = useAppSelector(selectCartCount)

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
            My Shop<Box component="span" sx={{ color: limeDark }}>.</Box>
          </Typography>
        </Box>

        {/* Center — search */}
        <SearchInput placeholder="Search refurbished tech" />

        {/* Right — actions */}
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'flex-end' }}>
          <IconButtonWithBadge icon={<ReceiptLongOutlinedIcon />} onClick={() => navigate('/orders')} title="Orders" />
          <IconButtonWithBadge icon={<PersonOutlineOutlinedIcon />} onClick={() => navigate('/signin')} title="Account" />
          <IconButtonWithBadge
            icon={<ShoppingCartOutlinedIcon />}
            badgeContent={itemCount}
            onClick={() => navigate('/cart')}
            title="Cart"
          />
        </Box>
      </Toolbar>

      {/* Category nav (from catalog feature) */}
      <CategoryNav />
    </AppBar>
  )
}