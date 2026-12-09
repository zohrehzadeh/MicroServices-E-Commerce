import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Box, Menu, MenuItem, Typography, useMediaQuery } from '@mui/material'
import { getStorefront, type ServiceLink } from '../../../../services/storefront'
import { NavButton } from '../../../components/ui'
import { lime, theme } from '../../../../styles/theme'

const fallbackServiceLinks: ServiceLink[] = [
  { label: 'Protect your tech', description: 'BackUp protection plans', url: '/services/protection' },
  { label: 'Repair DIY', description: 'Repair and care guides', url: '/services/repair' },
  { label: 'Express Replacement', description: 'Replacement shipped first, free', url: '/services/express-replacement' },
]

const fallbackCategories = [
  'Great deals', 'iPhone', 'Android', 'iPad', 'MacBook',
  'Windows Laptops', 'AirPods', 'Gaming consoles', 'Smartwatches', 'Home appliances', 'TVs',
]

export function CategoryNav() {
  const navigate = useNavigate()
  const [servicesAnchor, setServicesAnchor] = useState<HTMLElement | null>(null)
  const [categoriesAnchor, setCategoriesAnchor] = useState<HTMLElement | null>(null)
  const [categories, setCategories] = useState(fallbackCategories)
  const [serviceLinks, setServiceLinks] = useState(fallbackServiceLinks)
  const isCompact = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()
  const activeCategory = location.pathname.startsWith('/products')
    ? new URLSearchParams(location.search).get('category')
    : null

  useEffect(() => {
    const controller = new AbortController()
    getStorefront(controller.signal)
      .then((content: { categories: string[]; services: ServiceLink[] }) => {
        setCategories(content.categories)
        setServiceLinks(content.services)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  if (isCompact) {
    return (
      <Box sx={{ display: 'flex', px: 2, pb: 1 }}>
        <NavButton
          label="Categories ▾"
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => setCategoriesAnchor(e.currentTarget)}
          hoverColor={lime}
        />
        <Menu
          anchorEl={categoriesAnchor}
          open={!!categoriesAnchor}
          onClose={() => { setCategoriesAnchor(null); setServicesAnchor(null) }}
          slotProps={{ paper: { sx: { mt: 1, borderRadius: '8px', minWidth: 260, maxHeight: 480 } } }}
        >
          {categories.map(c => (
            <MenuItem
              key={c}
              onClick={() => {
                setCategoriesAnchor(null)
                navigate(`/products?category=${encodeURIComponent(c)}`)
              }}
            >
              {c}
            </MenuItem>
          ))}
          <MenuItem
            onClick={(e: React.MouseEvent<HTMLLIElement>) => setServicesAnchor(e.currentTarget)}
            sx={{ justifyContent: 'space-between' }}
          >
            Services ▸
          </MenuItem>
        </Menu>
        <Menu
          anchorEl={servicesAnchor}
          open={isCompact && !!servicesAnchor}
          onClose={() => setServicesAnchor(null)}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
          slotProps={{ paper: { sx: { borderRadius: '8px', minWidth: 240, ml: 0.5 } } }}
        >
          {serviceLinks.map(s => (
            <MenuItem
              key={s.label}
              onClick={() => {
                setServicesAnchor(null)
                setCategoriesAnchor(null)
                navigate(s.url)
              }}
              sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{s.label}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>{s.description}</Typography>
            </MenuItem>
          ))}
        </Menu>
      </Box>
    )
  }

  return (
    <Box sx={{
      display: 'flex', gap: 0.5, px: { xs: 2, md: 4 }, pb: 1,
      overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' },
    }}>
      {categories.map(c => (
        <NavButton
          key={c}
          label={c}
          active={c === activeCategory}
          onClick={() => navigate(`/products?category=${encodeURIComponent(c)}`)}
          hoverColor={lime}
        />
      ))}
      <NavButton
        label="Services ▾"
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => setServicesAnchor(e.currentTarget)}
        hoverColor={lime}
      />
      <Menu
        anchorEl={servicesAnchor}
        open={!!servicesAnchor}
        onClose={() => setServicesAnchor(null)}
        slotProps={{ paper: { sx: { mt: 1, borderRadius: '8px', minWidth: 260 } } }}
      >
        {serviceLinks.map(s => (
          <MenuItem
            key={s.label}
            onClick={() => { setServicesAnchor(null); navigate(s.url) }}
            sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{s.label}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>{s.description}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  )
}