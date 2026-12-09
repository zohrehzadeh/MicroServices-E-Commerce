import { IconButton, Badge } from '@mui/material'

interface IconButtonWithBadgeProps {
  icon: React.ReactNode
  badgeContent?: number
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  title?: string
  badgeColor?: string
  badgeTextColor?: string
}

export function IconButtonWithBadge({
  icon,
  badgeContent,
  onClick,
  title,
  badgeColor = '#ffc93f',
  badgeTextColor = '#161a30',
}: IconButtonWithBadgeProps) {
  return (
    <IconButton onClick={onClick} title={title}>
      {badgeContent !== undefined ? (
        <Badge
          showZero
          badgeContent={badgeContent}
          sx={{ '& .MuiBadge-badge': { bgcolor: badgeColor, color: badgeTextColor, fontWeight: 700 } }}
        >
          {icon}
        </Badge>
      ) : (
        icon
      )}
    </IconButton>
  )
}