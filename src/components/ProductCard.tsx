import type { Product } from '../types'
import { money } from '../format'

interface Props {
  product: Product
  qty: number
  onAdd: () => void
  onRemove: () => void
}

export default function ProductCard({ product, qty, onAdd, onRemove }: Props) {
  return (
    <div className={`card ${qty > 0 ? 'card--in-cart' : ''}`}>
      <div className="card__img">
        {product.photo_url ? (
          <img src={product.photo_url} alt={product.name} loading="lazy" />
        ) : (
          <span className="card__emoji">🍽</span>
        )}
        {qty > 0 && <span className="card__badge">{qty}</span>}
      </div>
      <div className="card__body">
        <div className="card__name">{product.name}</div>
        {product.description && <div className="card__description">{product.description}</div>}
        <div className="card__price">{money(product.price)} so‘m</div>
        <div className="card__controls">
          {qty > 0 ? (
            <>
              <button className="ctrl ctrl--minus" onClick={onRemove} aria-label="Ayirish">
                −
              </button>
              <span className="card__qty" key={qty}>
                {qty}
              </span>
            </>
          ) : (
            <span />
          )}
          <button className="ctrl ctrl--plus" onClick={onAdd} aria-label="Qo'shish">
            +
          </button>
        </div>
      </div>
    </div>
  )
}
