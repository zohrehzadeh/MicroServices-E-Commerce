import { useEffect } from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { theme } from '../styles/theme'
import AppLayout from './layout/AppLayout.tsx'
import HomePage from './features/home/HomePage.tsx'
import ProductsPage from './features/catalog/ProductsPage.tsx'
import ProductDetailPage from './features/catalog/ProductDetailPage.tsx'
import CartPage from './features/basket/CartPage.tsx'
import OrdersPage from './features/orders/OrdersPage.tsx'
import OrderDetailPage from './features/orders/OrderDetailPage.tsx'
import CheckoutPage from './features/checkout/CheckoutPage.tsx'
import AccountPage from './features/AccountPage.tsx'
import RequireAuth from './features/account/RequireAuth.tsx'
import { fetchCurrentUser } from './features/account/accountSlice.ts'
import { store, useAppDispatch } from './store/store.ts'

function AppRoutes() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    void dispatch(fetchCurrentUser())
  }, [dispatch])

  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<RequireAuth><CheckoutPage /></RequireAuth>} />
        <Route path="/create-account" element={<AccountPage key="register" mode="register" />} />
        <Route path="/signin" element={<AccountPage key="signin" mode="signin" />} />
        <Route path="/confirm-email" element={<AccountPage key="confirm" mode="confirm" />} />
        <Route path="/orders" element={<RequireAuth><OrdersPage /></RequireAuth>} />
        <Route path="/orders/:id" element={<RequireAuth><OrderDetailPage /></RequireAuth>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  )
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Provider store={store}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </Provider>
    </ThemeProvider>
  )
}
