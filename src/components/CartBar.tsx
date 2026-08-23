import { money } from '../format'
import type { CartItem } from '../types'

interface Props {
  items: CartItem[]
  submitting: boolean
  onSubmit: () => void
}

export default function CartBar({ items, submitting, onSubmit }: Props) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const courierFee = total >= 200000 ? 0 : 35000
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <div className="cartbar">
      <div className="cartbar__info">
        {count > 0 ? (
          <>
            <span className="cartbar__count">{count} ta mahsulot</span>
            <span className="cartbar__delivery">🚚 {courierFee === 0 ? 'Tekin' : `${money(courierFee)} so‘m`}</span>
            <span className="cartbar__total">💰 {money(total + courierFee)} so‘m</span>
          </>
        ) : (
          <span className="cartbar__empty">🛒 Savat bo‘sh</span>
        )}
      </div>
      <button
        className={`cartbar__btn ${count === 0 || submitting ? 'cartbar__btn--disabled' : ''}`}
        disabled={count === 0 || submitting}
        onClick={onSubmit}
      >
        {submitting ? '⏳ Saqlanmoqda...' : 'Buyurtma berish'}
      </button>
    </div>
  )
}
