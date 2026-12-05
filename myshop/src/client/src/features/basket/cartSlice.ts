import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { addCartItem, getCart, removeCartItem, updateCartItem } from '../../../services/shoppingCart'
import type { Cart } from '../../types/cart'

export const fetchCart = createAsyncThunk('cart/fetch', () => getCart())

export const addToCart = createAsyncThunk(
  'cart/addItem',
  (productId: string) => addCartItem(productId, 1),
)

export const changeItemQuantity = createAsyncThunk(
  'cart/changeQuantity',
  async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
    await updateCartItem(itemId, quantity)
    return getCart()
  },
)

export const removeItem = createAsyncThunk(
  'cart/removeItem',
  async (itemId: string) => {
    await removeCartItem(itemId)
    return getCart()
  },
)

interface CartState {
  cart: Cart | null
  status: 'idle' | 'loading' | 'error'
  error: string
}

const initialState: CartState = { cart: null, status: 'idle', error: '' }

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCartError(state) {
      state.error = ''
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCart.pending, state => { state.status = 'loading' })
      .addCase(fetchCart.fulfilled, (state, { payload }) => {
        state.status = 'idle'
        state.cart = payload
        state.error = ''
      })
      .addCase(fetchCart.rejected, (state, { error }) => {
        state.status = 'error'
        state.error = error.message || 'Unable to load cart'
      })
      .addCase(addToCart.fulfilled, (state, { payload }) => { state.cart = payload })
      .addCase(changeItemQuantity.fulfilled, (state, { payload }) => { state.cart = payload })
      .addCase(removeItem.fulfilled, (state, { payload }) => { state.cart = payload })
  },
})

export const { clearCartError } = cartSlice.actions
export const selectCart = (state: { cart: CartState }) => state.cart.cart
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0
export default cartSlice.reducer
