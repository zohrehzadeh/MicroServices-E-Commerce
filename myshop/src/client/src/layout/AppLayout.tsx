import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import Header from './Header'
import Footer from './Footer'

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      {/* Page content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: '100%',
          maxWidth: 1800,
          mx: 'auto',
          px: { xs: 2, md: 4 },
          py: { xs: 3, md: 5 },
        }}
      >
        {children}
      </Box>

      <Footer />
    </Box>
  )
}
