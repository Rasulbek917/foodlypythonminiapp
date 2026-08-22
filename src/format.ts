export function money(n: number): string {
  return n.toLocaleString('ru-RU').replace(/,/g, ' ')
}

export function orderData(items: { name: string; price: number; qty: number }[]): string {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  return JSON.stringify({ items, total })
}
