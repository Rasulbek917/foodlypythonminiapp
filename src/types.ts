export interface Product {
  id: number
  name: string
  description?: string | null
  category?: string
  price: number // so'm
  photo_url?: string | null
}

export interface CartItem extends Product {
  qty: number
}

export interface OrderData {
  items: { name: string; price: number; qty: number }[]
  total: number
}

