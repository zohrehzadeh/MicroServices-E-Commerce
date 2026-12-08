import { Box, Divider, Typography } from '@mui/material'
import { ink } from '../../styles/theme'

const footerColumns: { title: string; links: string[] }[] = [
  { title: 'About us', links: ['Who are we?', 'The Alex Market Promise', 'Jobs'] },
  { title: 'Customer care', links: ['Help center', 'Track my order', '30-day returns', 'Warranty'] },
  { title: 'Services', links: ['Student offer', 'BackUp protection', 'Repair your tech', 'Express Replacement'] },
  { title: 'Top categories', links: ['iPhone', 'MacBook', 'iPad', 'AirPods', 'Gaming consoles'] },
]

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#f4f4f6', mt: 6, pt: 6, pb: 4, px: { xs: 2, md: 4 } }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 4 }}>
        {footerColumns.map(col => (
          <Box key={col.title}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1.5 }}>{col.title}</Typography>
            {col.links.map(l => (
              <Typography key={l} sx={{ fontSize: 13, color: 'text.secondary', mb: 0.75, cursor: 'pointer', '&:hover': { color: ink } }}>
                {l}
              </Typography>
            ))}
          </Box>
        ))}
      </Box>
      <Divider sx={{ my: 3 }} />
      <Typography sx={{ textAlign: 'center', fontSize: 12, color: 'text.secondary' }}>
        My Shop — Let's make a better planet.
      </Typography>
    </Box>
  )
}
