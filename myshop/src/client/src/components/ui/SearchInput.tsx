import { InputBase, Box } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

interface SearchInputProps {
  placeholder?: string
  onChange?: (value: string) => void
  value?: string
}

export function SearchInput({ placeholder = 'Search refurbished tech', onChange, value }: SearchInputProps) {
  return (
    <Box
      sx={{
        display: 'flex', alignItems: 'center', gap: 1,
        bgcolor: '#f4f4f6', borderRadius: 999, px: 2, py: 0.5,
        width: { xs: 220, sm: 360, md: 520 },
      }}
    >
      <SearchIcon sx={{ color: 'text.secondary' }} />
      <InputBase
        placeholder={placeholder}
        fullWidth
        sx={{ fontSize: 14 }}
        value={value}
        onChange={e => onChange?.(e.target.value)}
      />
    </Box>
  )
}