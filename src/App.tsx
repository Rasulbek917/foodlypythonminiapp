import { useEffect, useMemo, useState } from 'react'
import { fetchProducts } from './api'
import CartBar from './components/CartBar'
import ProductCard from './components/ProductCard'
import SearchBar from './components/SearchBar'
import type { CartItem, OrderData, Product } from './types'
import { getWebApp } from './telegram'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [cart, setCart] = useState<Record<number, number>>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const wa = getWebApp()
    wa?.ready()
    wa?.expand()
    const refreshProducts = () => fetchProducts().then(setProducts)
    refreshProducts()
    window.addEventListener('focus', refreshProducts)
    document.addEventListener('visibilitychange', refreshProducts)
    return () => {
      window.removeEventListener('focus', refreshProducts)
      document.removeEventListener('visibilitychange', refreshProducts)
    }
  }, [])

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category).filter(Boolean))] as string[],
    [products],
  )

  const filtered = useMemo(
    () => products.filter((p) =>
      
      p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (category === 'all' || p.category === category),
    ),
    [products, query, category],
  )
  const cartItems: CartItem[] = useMemo(
    () =>
      products
        .filter((p) => cart[p.id] > 0)
        .map((p) => ({ ...p, qty: cart[p.id] })),
    [products, cart],
  )

  function haptic() {
    getWebApp()?.HapticFeedback?.impactOccurred('light')
  }

  function add(p: Product) {
    haptic()
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }))
  }

  function remove(p: Product) {
    haptic()
    setCart((c) => {
      const next = { ...c }
      const q = (next[p.id] ?? 0) - 1
      if (q <= 0) delete next[p.id]
      else next[p.id] = q
      return next
    })
  }

  function submitOrder() {
    if (submitting || cartItems.length === 0) return
    setSubmitting(true)
    const orderData: OrderData = {
      items: cartItems.map((i) => ({ name: i.name, price: i.price, qty: i.qty })),
      total: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
    }
    const payload = JSON.stringify(orderData)
    // 4.4 — "Buyurtma saqlanmoqda..." ko'rsatiladi, keyin botga yuborilib app yopiladi.
    // sendData faqat reply-keyboard/menu tugmasi orqali ochilgan app'da ishlaydi;
    // inline web_app tugmasi uchun ham xavfsiz bo'lishi uchun kichik kechikish beriladi.
    setTimeout(() => {
      try {
        getWebApp()?.sendData(payload)
      } catch (e) {
        console.warn('sendData ishlamadi', e)
      }
      setTimeout(() => {
        setSubmitting(false)
        getWebApp()?.close()
      }, 400)
    }, 300)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Restaurant</h1>
      </header>

      <SearchBar value={query} onChange={setQuery} />

      {categories.length > 0 && (
        <label className="category-filter">
          <span>Kategoriya</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">Barchasi</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      )}

      <div className="grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} qty={cart[p.id] ?? 0} onAdd={() => add(p)} onRemove={() => remove(p)} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty">
          <div className="empty__emoji">🔎</div>
          <div>«{query}» bo‘yicha hech narsa topilmadi</div>
        </div>
      )}

      <CartBar items={cartItems} submitting={submitting} onSubmit={submitOrder} />

      {submitting && (
        <div className="overlay">
          <div className="spinner" />
          <div>Buyurtma saqlanmoqda...</div>
        </div>
      )}
    </div>
  )
}
