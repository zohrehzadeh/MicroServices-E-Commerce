import { useState } from 'react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Typography from '@mui/material/Typography'
import { theme } from '../styles/theme'
import AppLayout from './layout/AppLayout.tsx'
import type { PageKey } from './layout/AppLayout.tsx'
import ProductsPage from './features/catalog/ProductsPage.tsx'

export default function App() {
  const [page, setPage] = useState<PageKey>('products')

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppLayout page={page} onNavigate={setPage}>
        {page === 'products' && <ProductsPage />}
        {page === 'home' && <Typography variant="h5">Welcome to MyShop</Typography>}
        {page === 'cart' && <Typography variant="h5">Shopping Cart — coming in section 12</Typography>}
        {page === 'orders' && <Typography variant="h5">Orders — coming in section 12</Typography>}
        {page === 'about' && (
          <Typography variant="body1">
            MyShop — a .NET 10, React, and SQL Server monolith with Aspire orchestration.
          </Typography>
        )}
      </AppLayout>
    </ThemeProvider>
  )
}
