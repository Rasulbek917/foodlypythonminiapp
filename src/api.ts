import type { Product } from './types'

// VITE_API_URL public bot API manziliga o'rnatilganda mahsulotlar bot bazasidan olinadi.
const API_URL = import.meta.env.VITE_API_URL as string | undefined

async function fetchProducts(): Promise<Product[]> {
  if (!API_URL) {
    console.error('VITE_API_URL sozlanmagan')
    return []
  }
  try {
    const res = await fetch(`${API_URL}/products`, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.products ?? []
  } catch {
    console.error('API dan mahsulotlar olinmadi')
    return []
  }
}

export { API_URL, fetchProducts }
