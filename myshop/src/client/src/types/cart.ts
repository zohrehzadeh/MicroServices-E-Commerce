import type { CartItem } from "./cartItem"

export interface Cart {
    id: string
    items: CartItem[]
    total: number
}