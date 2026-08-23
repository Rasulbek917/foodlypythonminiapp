export interface Product {
  id: number
  name: string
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

export interface Banner {
  title: string
  subtitle: string
  gradient: string
  photo_url?: string | null
}
