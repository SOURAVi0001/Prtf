import { useEffect, useRef, useState } from 'react'

const BASE = import.meta.env.BASE_URL

/**
 * Interactive hero cutout: shifts and turns toward the visitor's cursor
 * using Sourav's uploaded cutout portraits.
 */
export default function LookAt({ className = '', label = 'Portrait' }) {
  const wrap = useRef(null)
  const [lookLeft, setLookLeft] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0, r: 0 })

  useEffect(() => {
    const move = (e) => {
      const el = wrap.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width * 0.9)))
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.35)) / (r.height * 0.8)))
      setLookLeft(dx < -0.18)
      setOffset({ x: dx * 10, y: dy * 6, r: dx * 2.2 })
    }
    const leave = () => {
      setLookLeft(false)
      setOffset({ x: 0, y: 0, r: 0 })
    }
    addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  const src = `${BASE}${lookLeft ? 'img/sourav/4.png' : 'img/sourav/3.png'}`

  return (
    <div
      ref={wrap}
      className={className}
      aria-label={label}
      role="img"
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${offset.r}deg)`,
        transition: 'transform 0.25s ease-out',
      }}
    >
      <img
        src={src}
        alt={label}
        style={{
          height: '92%',
          width: 'auto',
          maxWidth: '100%',
          objectFit: 'contain',
          objectPosition: 'bottom center',
        }}
      />
    </div>
  )
}
