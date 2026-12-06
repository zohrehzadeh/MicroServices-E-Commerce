import { Provider } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Typography from '@mui/material/Typography'
import { theme } from '../styles/theme'
import AppLayout from './layout/AppLayout.tsx'
import ProductsPage from './features/catalog/ProductsPage.tsx'
import CartPage from './features/basket/CartPage.tsx'
import OrdersPage from './features/orders/OrdersPage.tsx'
import OrderDetailPage from './features/orders/OrderDetailPage.tsx'
import CheckoutPage from './features/checkout/CheckoutPage.tsx'
import { store } from './store/store.ts'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Provider store={store}>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Typography variant="h5">Welcome to MyShop</Typography>} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/orders/:id" element={<OrderDetailPage />} />
              <Route
                path="/about"
                element={(
                  <Typography variant="body1">
                    MyShop — a .NET 10, React, and SQL Server monolith with Aspire orchestration.
                  </Typography>
                )}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </Provider>
    </ThemeProvider>
  )
}
