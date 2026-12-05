export interface OrderItem {
  id: string
  productId: string
  productName: string
  quantity: number
  price: number
}

export interface OrderDetail {
  id: string
  userName: string
  totalPrice: number
  createdAt: string
  items: OrderItem[]
}
