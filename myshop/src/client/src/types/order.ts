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
  firstName: string
  lastName: string
  emailAddress: string
  addressLine: string
  items: OrderItem[]
}
