import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  AppBar, Badge, Box, Drawer, List, ListItemButton, ListItemIcon,
  ListItemText, Toolbar, Typography,
} from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import StorefrontIcon from '@mui/icons-material/Storefront'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import { sidebarGradient } from '../../styles/theme'
import { useAppSelector } from '../store/store'
import { selectCartCount } from '../features/basket/cartSlice'

const drawerWidth = 240

const items: { path: string; label: string; icon: ReactNode }[] = [
  { path: '/', label: 'Home', icon: <HomeIcon /> },
  { path: '/products', label: 'Products', icon: <StorefrontIcon /> },
  { path: '/cart', label: 'Shopping Cart', icon: <ShoppingCartIcon /> },
  { path: '/orders', label: 'Orders', icon: <ReceiptLongIcon /> },
]

export default function AppLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const itemCount = useAppSelector(selectCartCount)

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: theme => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>EShop</Typography>
          <Typography
            component="button"
            onClick={() => navigate('/about')}
            sx={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', font: 'inherit' }}
          >
            About
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          '& .MuiDrawer-paper': { width: drawerWidth, background: sidebarGradient, borderRight: 'none' },
        }}
      >
        <Toolbar />
        <List>
          {items.map(item => (
            <ListItemButton
              key={item.path}
              selected={pathname === item.path}
              onClick={() => navigate(item.path)}
            >
              <ListItemIcon sx={{ color: 'text.secondary' }}>
                {item.path === '/cart'
                  ? <Badge badgeContent={itemCount} color="primary">{item.icon}</Badge>
                  : item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Box sx={{
          display: 'flex', flexDirection: 'column', alignItems: 'stretch',
          gap: 2, width: '100%', maxWidth: 1200, mx: 'auto',
        }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
