import { useEffect, useState, type MouseEvent } from 'react'
import { AppBar, Toolbar, Typography, Box, Divider, Menu, MenuItem } from '@mui/material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { SearchInput, IconButtonWithBadge } from '../components/ui'
import { CategoryNav } from '../features/catalog/components/CategoryNav'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import { ink, limeDark } from '../../styles/theme'
import { useAppDispatch, useAppSelector } from '../store/store'
import { selectCartCount } from '../features/basket/cartSlice'
import { selectCurrentUser, signOutAccount } from '../features/account/accountSlice'

export default function Header() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const itemCount = useAppSelector(selectCartCount)
  const currentUser = useAppSelector(selectCurrentUser)
  const [accountAnchor, setAccountAnchor] = useState<HTMLButtonElement | null>(null)
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')

  // Keep the field in sync with the URL (?q=...), including browser back/forward.
  useEffect(() => {
    setQuery(searchParams.get('q') ?? '')
  }, [searchParams])

  const submitSearch = (term: string) => {
    const trimmed = term.trim()
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products')
  }

  const openAccountMenu = (event: MouseEvent<HTMLButtonElement>) => {
    if (currentUser) {
      setAccountAnchor(event.currentTarget)
    } else {
      navigate('/signin')
    }
  }

  const signOut = async () => {
    setAccountAnchor(null)
    await dispatch(signOutAccount()).unwrap().catch(() => undefined)
    navigate('/signin', { replace: true })
  }

  return (
    <AppBar position="sticky" elevation={0}
      sx={{
        bgcolor: 'rgba(255,255,255,0.72)', color: ink,
        borderBottom: '1px solid', borderColor: 'divider',
        backdropFilter: 'saturate(180%) blur(20px)',
      }}>
      <Toolbar sx={{ gap: 3, px: { xs: 2, md: 4 } }}>
        {/* Left — logo */}
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
          <Typography
            variant="h5"
            onClick={() => navigate('/')}
            sx={{ fontWeight: 800, letterSpacing: '-0.03em', cursor: 'pointer', whiteSpace: 'nowrap', userSelect: 'none' }}
          >
            My Shop<Box component="span" sx={{ color: limeDark }}>.</Box>
          </Typography>
        </Box>

        {/* Center — search */}
        <SearchInput
          placeholder="Search products or prices"
          value={query}
          onChange={setQuery}
          onSubmit={submitSearch}
        />

        {/* Right — actions */}
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'flex-end' }}>
          <IconButtonWithBadge icon={<ReceiptLongOutlinedIcon />} onClick={() => navigate('/orders')} title="Orders" />
          {currentUser && (
            <Typography variant="body2" noWrap
              sx={{ display: { xs: 'none', md: 'block' }, maxWidth: 180, color: 'text.secondary' }}>
              {currentUser.email}
            </Typography>
          )}
          <IconButtonWithBadge icon={<PersonOutlineOutlinedIcon />} onClick={openAccountMenu} title="Account" />
          <Menu
            anchorEl={accountAnchor}
            open={Boolean(accountAnchor)}
            onClose={() => setAccountAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{ paper: { sx: { minWidth: 220, borderRadius: '8px', mt: 0.5 } } }}
          >
            <MenuItem disabled sx={{ opacity: '1 !important', fontWeight: 600 }}>{currentUser?.email}</MenuItem>
            <Divider />
            <MenuItem onClick={() => { setAccountAnchor(null); navigate('/orders') }}>My orders</MenuItem>
            <MenuItem onClick={() => void signOut()}>Sign out</MenuItem>
          </Menu>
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
