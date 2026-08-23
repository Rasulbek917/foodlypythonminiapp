import { useEffect, useState } from 'react'
import { DEMO_BANNERS } from '../api'

interface Props {
  banners?: { title: string; subtitle: string; gradient: string; photo_url?: string | null }[]
}

export default function BannerSlider({ banners = DEMO_BANNERS }: Props) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (banners.length === 0) return undefined
    const t = setInterval(() => setIndex((i) => (i + 1) % banners.length), 4000)
    return () => clearInterval(t)
  }, [banners.length])

  if (banners.length === 0) return null

  return (
    <div className="banner">
      {banners.map((b, i) => (
        <div
          key={i}
          className={`banner__slide ${i === index ? 'banner__slide--active' : ''}`}
          style={{
            background: b.photo_url ? `url(${b.photo_url}) center / cover` : '#263238',
          }}
        >
          <div className="banner__title">{b.title}</div>
          <div className="banner__subtitle">{b.subtitle}</div>
        </div>
      ))}
      <div className="banner__dots">
        {banners.map((_, i) => (
          <span
            key={i}
            className={`banner__dot ${i === index ? 'banner__dot--active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  )
}
