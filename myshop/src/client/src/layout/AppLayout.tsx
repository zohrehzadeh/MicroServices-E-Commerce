import type { ReactNode } from 'react'
import {
  AppBar, Box, Drawer, List, ListItemButton, ListItemIcon,
  ListItemText, Toolbar, Typography,
} from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import StorefrontIcon from '@mui/icons-material/Storefront'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import { sidebarGradient } from '../../styles/theme'

const drawerWidth = 240

export type PageKey = 'home' | 'products' | 'cart' | 'orders' | 'about'

const items: { key: PageKey; label: string; icon: ReactNode }[] = [
  { key: 'home', label: 'Home', icon: <HomeIcon /> },
  { key: 'products', label: 'Products', icon: <StorefrontIcon /> },
  { key: 'cart', label: 'Shopping Cart', icon: <ShoppingCartIcon /> },
  { key: 'orders', label: 'Orders', icon: <ReceiptLongIcon /> },
]

export default function AppLayout(
  { page, onNavigate, children }: { page: PageKey; onNavigate: (p: PageKey) => void; children: ReactNode },
) {
  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: theme => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>EShop</Typography>
          <Typography
            component="button"
            onClick={() => onNavigate('about')}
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
              key={item.key}
              selected={page === item.key}
              onClick={() => onNavigate(item.key)}
            >
              <ListItemIcon sx={{ color: 'text.secondary' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {children}
      </Box>
    </Box>
  )
}
