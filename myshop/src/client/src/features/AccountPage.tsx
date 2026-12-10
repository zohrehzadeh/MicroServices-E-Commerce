import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link as RouterLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Alert, Box, Button, Checkbox, Divider, FormControlLabel, IconButton,
  InputAdornment, Link, Paper, Stack, TextField, Typography,
} from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import { accountErrorMessage, confirmEmail, registerAccount } from '../../services/account'
import { signInAccount } from './account/accountSlice'
import { useAppDispatch } from '../store/store'
import { usePageTitle } from '../lib/usePageTitle'

type Mode = 'register' | 'signin' | 'confirm'

export default function AccountPage({ mode }: { mode: Mode }) {
  const dispatch = useAppDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const returnTo = (location.state as { from?: { pathname: string; search: string; hash: string } } | null)
    ?.from
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [token, setToken] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [registered, setRegistered] = useState(false)
  const confirming = mode === 'confirm' || registered
  const creating = mode === 'register' && !registered
  const title = confirming ? 'Confirm your email' : creating ? 'Create an account' : 'Sign in'
  usePageTitle(title)

  // Confirmation links from email carry ?email=...&token=...
  useEffect(() => {
    if (mode === 'confirm') {
      setEmail(searchParams.get('email') ?? '')
      setToken(searchParams.get('token') ?? '')
    }
  }, [mode, searchParams])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    if (creating && password !== repeatPassword) {
      setError('Your passwords do not match.')
      return
    }
    setPending(true)
    try {
      if (confirming) {
        await confirmEmail(email, token)
        setToken('')
        setSuccess('Email confirmed. You can now sign in.')
      } else if (creating) {
        const result = await registerAccount({ email, password })
        setPassword('')
        setRepeatPassword('')
        setRegistered(true)
        if (import.meta.env.DEV) setToken(result.devConfirmationToken ?? '')
      } else {
        await dispatch(signInAccount({ email, password, rememberMe })).unwrap()
        navigate(returnTo ? `${returnTo.pathname}${returnTo.search}${returnTo.hash}` : '/', { replace: true })
      }
    } catch (error) {
      setError(accountErrorMessage(error))
    } finally {
      setPending(false)
    }
  }

  return (
    <Box sx={{ bgcolor: '#f6f7fa', px: 2, py: { xs: 4, md: 7 }, minHeight: '70vh' }}>
      <Paper variant="outlined" sx={{ maxWidth: 460, mx: 'auto', p: { xs: 3, sm: 5 } }}>
        <Stack spacing={3}>
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{ display: 'inline-flex', p: 1.5, bgcolor: 'secondary.main', borderRadius: '50%', mb: 2 }}>
              <LockOutlinedIcon />
            </Box>
            <Typography component="h1" variant="h4">{title}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {confirming ? 'One more step to get your account ready.' : creating
                ? 'Your next great find starts here.' : 'Welcome back. Let’s find something great.'}
            </Typography>
          </Box>

          {error && <Alert severity="error">{error}</Alert>}
          {success ? (
            <Stack spacing={3}>
              <Alert severity="success">{success}</Alert>
              <Button component={RouterLink} to={confirming ? '/signin' : '/products'} variant="contained" size="large">
                {confirming ? 'Continue to sign in' : 'Continue shopping'}
              </Button>
            </Stack>
          ) : (
            <Box component="form" onSubmit={submit}>
              <Stack spacing={2.5}>
                {confirming && (
                  <Alert severity="info">
                    Enter your email and confirmation token. Email delivery is not available yet.
                    {import.meta.env.DEV && token && ' Your development token has been filled in for testing.'}
                  </Alert>
                )}
                <TextField label="Email address" name="email" type="email" autoComplete="email" required fullWidth
                  value={email} onChange={event => setEmail(event.target.value)} disabled={pending} />
                {confirming ? (
                  <TextField label="Confirmation token" name="token" required fullWidth multiline minRows={3}
                    value={token} onChange={event => setToken(event.target.value)} disabled={pending} />
                ) : (
                  <>
                    <TextField label="Password" name="password" type={showPassword ? 'text' : 'password'} required fullWidth
                      autoComplete={creating ? 'new-password' : 'current-password'}
                      value={password} onChange={event => setPassword(event.target.value)} disabled={pending}
                      helperText={creating ? 'Use at least 12 characters, including uppercase, lowercase, and a number.' : undefined}
                      slotProps={{
                        htmlInput: { minLength: creating ? 12 : undefined },
                        input: { endAdornment: (
                          <InputAdornment position="end">
                            <IconButton aria-label={showPassword ? 'Hide password' : 'Show password'}
                              onClick={() => setShowPassword(value => !value)} edge="end">
                              {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
                            </IconButton>
                          </InputAdornment>
                        ) },
                      }} />
                    {creating ? (
                      <TextField label="Confirm password" name="confirmPassword" type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password" required fullWidth value={repeatPassword}
                        onChange={event => setRepeatPassword(event.target.value)} disabled={pending} />
                    ) : (
                      <FormControlLabel control={<Checkbox checked={rememberMe} disabled={pending}
                        onChange={event => setRememberMe(event.target.checked)} />} label="Keep me signed in" />
                    )}
                  </>
                )}
                <Button type="submit" variant="contained" size="large" disabled={pending} fullWidth>
                  {pending ? 'Please wait…' : title}
                </Button>
              </Stack>
            </Box>
          )}

          <Divider />
          <Stack spacing={1.5} sx={{ textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              {creating ? 'Already have an account? ' : 'New to My Shop? '}
              <Link component={RouterLink} to={creating ? '/signin' : '/create-account'} sx={{ fontWeight: 700 }}>
                {creating ? 'Sign in' : 'Create an account'}
              </Link>
            </Typography>
            {!confirming && !creating && (
              <Link component={RouterLink} to="/confirm-email" variant="body2">Confirm your email</Link>
            )}
            <Link component={RouterLink} to="/" variant="body2" color="text.secondary">Back to shopping</Link>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  )
}
