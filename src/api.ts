import type { Product } from './types'

const configuredApiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.trim()
const API_URL = (configuredApiUrl || 'https://restauran-bot-toliq-loyiha.onrender.com/api').replace(/\/+$/, '')
const PRODUCTS_URL = API_URL.endsWith('/api') ? `${API_URL}/products` : `${API_URL}/api/products`

async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${PRODUCTS_URL}?t=${Date.now()}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.products ?? []
  } catch {
    console.error('API dan mahsulotlar olinmadi')
    return []
  }
}

export { API_URL, fetchProducts }
