import { Button } from '@mui/material'

interface NavButtonProps {
  label: string
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
  active?: boolean
  hoverColor?: string
}

export function NavButton({ label, onClick, active = false, hoverColor = '#d4f96a' }: NavButtonProps) {
  return (
    <Button
      size="small"
      onClick={onClick}
      sx={{
        color: '#161a30',
        fontWeight: active ? 700 : 600,
        fontSize: 13,
        whiteSpace: 'nowrap',
        border: active ? '2px solid #ffc93f' : 'none',
        bgcolor: active ? '#fff8e7' : 'transparent',
        '&:hover': { bgcolor: hoverColor },
      }}
    >
      {label}
    </Button>
  )
}