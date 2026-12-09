import type { ReactElement } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Box, CircularProgress } from '@mui/material'
import { useAppSelector } from '../../store/store'
import { selectAccountStatus, selectCurrentUser } from './accountSlice'

export default function RequireAuth({ children }: { children: ReactElement }) {
  const location = useLocation()
  const user = useAppSelector(selectCurrentUser)
  const status = useAppSelector(selectAccountStatus)

  if (status === 'idle' || status === 'loading') {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress aria-label="Checking your account" />
      </Box>
    )
  }

  if (!user) {
    return <Navigate to="/signin" state={{ from: location }} replace />
  }

  return children
}
