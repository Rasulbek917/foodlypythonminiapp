interface Props {
  value: string
  onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="search">
      <span className="search__icon">🔍</span>
      <input
        className="search__input"
        type="text"
        placeholder="Taom qidirish..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button className="search__clear" onClick={() => onChange('')} aria-label="Tozalash">
          ✕
        </button>
      )}
    </div>
  )
}
