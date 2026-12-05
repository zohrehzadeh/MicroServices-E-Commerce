import axios from 'axios'
import { httpClient } from "../src/lib/httpClient";
import type { OrderSummary } from "../src/types/orderSummary";

export async function getOrders(signal?: AbortSignal): Promise<OrderSummary[]> {
  const response = await httpClient.get<OrderSummary[]>('/order', { signal })
  return response.data
}

export interface CheckoutForm {
  firstName: string
  lastName: string
  emailAddress: string
  addressLine: string
}

export async function checkout(form: CheckoutForm): Promise<{ orderId: string }> {
  const response = await httpClient.post<{ orderId: string }>('/checkout', form)
  return response.data
}

export function orderErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error) && error.response) {
    return `${fallback} (${error.response.status})`
  }
  return fallback
}
