import type { CartItem } from "./cartItem"

export interface Cart {
    id: string
    userName: string
    items: CartItem[]
    total: number
}