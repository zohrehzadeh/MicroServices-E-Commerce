import { InputBase, Box, IconButton } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

interface SearchInputProps {
  placeholder?: string
  onChange?: (value: string) => void
  onSubmit?: (value: string) => void
  value?: string
}

export function SearchInput({ placeholder = 'Search refurbished tech', onChange, onSubmit, value }: SearchInputProps) {
  return (
    <Box
      component="form"
      role="search"
      onSubmit={event => {
        event.preventDefault()
        onSubmit?.(value ?? '')
      }}
      sx={{
        display: 'flex', alignItems: 'center', gap: 1,
        bgcolor: '#f5f5f7', borderRadius: 999, pl: 2, pr: 0.5, py: 0.5,
        width: { xs: 200, sm: 360, md: 520 },
      }}
    >
      <InputBase
        placeholder={placeholder}
        fullWidth
        sx={{ fontSize: 14 }}
        value={value}
        onChange={event => onChange?.(event.target.value)}
        inputProps={{ 'aria-label': placeholder }}
      />
      <IconButton type="submit" size="small" title="Search">
        <SearchIcon sx={{ color: 'text.secondary' }} />
      </IconButton>
    </Box>
  )
}
