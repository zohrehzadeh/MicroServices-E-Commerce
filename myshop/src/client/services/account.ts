import axios from 'axios'
import { httpClient } from '../src/lib/httpClient'

export interface AccountRequest {
  email: string
  password: string
  rememberMe?: boolean
}

export interface CurrentUser {
  email: string | null
  emailConfirmed: boolean
}

export async function registerAccount(request: AccountRequest) {
  const response = await httpClient.post<{ message: string; devConfirmationToken?: string }>('/account/register', request)
  return response.data
}

export async function signIn(request: AccountRequest) {
  await httpClient.post('/account/login', request)
}

export async function confirmEmail(email: string, token: string) {
  await httpClient.post('/account/confirm', { email, token })
}

export async function getCurrentUser(signal?: AbortSignal) {
  const response = await httpClient.get<CurrentUser>('/account/me', { signal })
  return response.data
}

export async function signOut() {
  await httpClient.post('/account/logout')
}

export function accountErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error) || !error.response) {
    return 'Unable to connect. Please check your connection and try again.'
  }

  const data: unknown = error.response.data
  if (data && typeof data === 'object') {
    const body = data as { message?: unknown; errors?: unknown }
    if (typeof body.message === 'string') return body.message
    if (Array.isArray(body.errors)) {
      const messages = body.errors.flatMap((item: unknown) =>
        item && typeof item === 'object' && 'description' in item && typeof item.description === 'string'
          ? [item.description] : [])
      if (messages.length) return messages.join(' ')
    }
  }

  return 'We could not complete your request. Please try again.'
}
