import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: { main: '#8b4513', contrastText: '#ffffff' },
    background: { default: '#faf6ef', paper: '#ffffff' },
    text: { primary: '#2b2b2b', secondary: '#6b6259' },
  },
  typography: {
    fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        outlined: {
          '&:hover': {
            backgroundColor: '#8b4513',
            color: '#ffffff',
          },
        },
      },
    },
  },
})

export const sidebarGradient =
  'linear-gradient(180deg, #f5ecdf 0%, #eaddcb 60%, #e2d2bc 100%)'
