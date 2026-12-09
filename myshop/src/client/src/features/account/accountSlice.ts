import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import {
  getCurrentUser,
  signIn,
  signOut,
  type AccountRequest,
  type CurrentUser,
} from '../../../services/account'

export const fetchCurrentUser = createAsyncThunk<CurrentUser | null>(
  'account/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      return await getCurrentUser()
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) return null
      return rejectWithValue(error)
    }
  },
)

export const signInAccount = createAsyncThunk(
  'account/signIn',
  async (request: AccountRequest) => {
    await signIn(request)
    return getCurrentUser()
  },
)

export const signOutAccount = createAsyncThunk('account/signOut', () => signOut())

interface AccountState {
  user: CurrentUser | null
  status: 'idle' | 'loading' | 'ready' | 'error'
}

const initialState: AccountState = { user: null, status: 'idle' }

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCurrentUser.pending, state => { state.status = 'loading' })
      .addCase(fetchCurrentUser.fulfilled, (state, { payload }) => {
        state.user = payload
        state.status = 'ready'
      })
      .addCase(fetchCurrentUser.rejected, state => {
        state.user = null
        state.status = 'error'
      })
      .addCase(signInAccount.pending, state => { state.status = 'loading' })
      .addCase(signInAccount.fulfilled, (state, { payload }) => {
        state.user = payload
        state.status = 'ready'
      })
      .addCase(signInAccount.rejected, state => { state.status = 'ready' })
      .addCase(signOutAccount.fulfilled, state => {
        state.user = null
        state.status = 'ready'
      })
      .addCase(signOutAccount.rejected, state => {
        state.user = null
        state.status = 'ready'
      })
  },
})

export const selectCurrentUser = (state: { account: AccountState }) => state.account.user
export const selectAccountStatus = (state: { account: AccountState }) => state.account.status
export default accountSlice.reducer
