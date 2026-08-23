import type { Banner, Product } from './types'

// .env da VITE_API_URL berilsa (masalan https://tunnel-domain/api) — bot bazasidan olinadi,
// aks holda quyidagi demo mahsulotlar ishlatiladi.
const API_URL = import.meta.env.VITE_API_URL as string | undefined

export const DEMO_BANNERS = [
  { title: '🔥 Yangi taomlar!', subtitle: 'Har kuni yangi taomlar bilan', gradient: 'linear-gradient(135deg, #ff9a44, #fc6076)' },
  { title: '🚚 Bepul yetkazish', subtitle: '50 000 so’m dan yuqori buyurtmalarga', gradient: 'linear-gradient(135deg, #43cea2, #185a9d)' },
  { title: '💰 Chegirmalar', subtitle: 'Har juma — 20% gacha chegirma', gradient: 'linear-gradient(135deg, #8e2de2, #4a00e0)' },
]

const DEMO_PRODUCTS: Product[] = [
  { id: 1, name: 'Osh', price: 25000 },
  { id: 2, name: 'Somsa (go‘shtli)', price: 5000 },
  { id: 3, name: 'Lagman', price: 22000 },
  { id: 4, name: 'Manti', price: 18000 },
  { id: 5, name: 'Sho‘rva', price: 15000 },
  { id: 6, name: 'Choy (ko‘k)', price: 3000 },
]

async function fetchProducts(): Promise<Product[]> {
  if (!API_URL) return DEMO_PRODUCTS
  try {
    const res = await fetch(`${API_URL}/products`, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.products?.length ? data.products : DEMO_PRODUCTS
  } catch {
    console.warn('API dan mahsulotlar olinmadi — demo ro‘yxat ishlatiladi')
    return DEMO_PRODUCTS
  }
}

async function fetchBanners(): Promise<Banner[]> {
  if (!API_URL) return DEMO_BANNERS
  try {
    const res = await fetch(`${API_URL}/banners`, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.banners?.filter((banner: Banner) => banner.title && banner.photo_url) ?? []
  } catch {
    return []
  }
}

export { API_URL, fetchBanners, fetchProducts }
