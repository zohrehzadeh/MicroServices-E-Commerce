import { createTheme } from '@mui/material/styles'

// Back Market–inspired design tokens
export const ink = '#161a30'
export const lime = '#ffc93f' // lime #d4f96a
export const limeDark = '#ffc93f' // lime dark #a8d63a
export const gold = '#ffc93f'
export const spacePurple = '#2e2148'
export const goldGradient = 'linear-gradient(135deg, #f2d57e 0%, #e7c15f 45%, #c99a2e 100%)'

export const theme = createTheme({
  palette: {
    primary: { main: ink, contrastText: '#ffffff' },
    secondary: { main: lime, contrastText: ink },
    background: { default: '#ffffff', paper: '#ffffff' },
    text: { primary: ink, secondary: '#5a5f7a' },
    divider: '#e4e5ec',
  },
  typography: {
    fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h4: { fontWeight: 800, letterSpacing: '-0.02em' },
    h5: { fontWeight: 800, letterSpacing: '-0.02em' },
    h6: { fontWeight: 700, letterSpacing: '-0.01em' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'button:focus, button:focus-visible': { outline: 'none' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 22 },
        contained: {
          '&:hover': { backgroundColor: '#2a3050' },
        },
        outlined: {
          borderColor: ink,
          color: ink,
          '&:hover': {
            backgroundColor: ink,
            color: '#ffffff',
            borderColor: ink,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 16 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 700 },
      },
    },
  },
})
