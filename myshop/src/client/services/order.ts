import axios from 'axios'
import { httpClient } from "../src/lib/httpClient";
import type { OrderSummary } from "../src/types/orderSummary";
import type { OrderDetail } from "../src/types/order";

export async function getOrders(signal?: AbortSignal): Promise<OrderSummary[]> {
  const response = await httpClient.get<OrderSummary[]>('/orders', { signal })
  return response.data
}

export async function getOrder(id: string, signal?: AbortSignal): Promise<OrderDetail> {
  const response = await httpClient.get<OrderDetail>(`/orders/${id}`, { signal })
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

export async function createPaymentSession(orderId: string): Promise<{ url: string }> {
  const response = await httpClient.post<{ url: string }>('/payments/checkout-session', { orderId })
  return response.data
}

export function orderErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error) && error.response) {
    return `${fallback} (${error.response.status})`
  }
  return fallback
}
