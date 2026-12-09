import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import cartReducer from '../features/basket/cartSlice'
import accountReducer from '../features/account/accountSlice'

export const store = configureStore({
  reducer: { cart: cartReducer, account: accountReducer },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
