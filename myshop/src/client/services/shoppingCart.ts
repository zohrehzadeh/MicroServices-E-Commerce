import axios from 'axios'
import { httpClient } from "../src/lib/httpClient";
import type { Cart } from "../src/types/cart";




export async function getCart(signal?: AbortSignal): Promise<Cart> {
  const response = await httpClient.get<Cart>('/cart', { signal })
  console.log(response.data)
  return response.data
}

export async function addCartItem(productId: string, quantity = 1): Promise<Cart> {
  const response = await httpClient.post<Cart>('/cart/items', { productId, quantity })
  return response.data
}

export async function updateCartItem(itemId: string, quantity: number): Promise<void> {
  await httpClient.put(`/cart/items/${itemId}`, { quantity })
}

export async function removeCartItem(itemId: string): Promise<void> {
  await httpClient.delete(`/cart/items/${itemId}`)
}

export function cartErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error) && error.response) {
    return `${fallback} (${error.response.status})`
  }
  return fallback
}
