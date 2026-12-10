import { useEffect, useRef } from 'react'
import { useIsExporting, useSlides } from '@deckio/deck-engine'
import copilotMascot from '../../data/winter/copilot-mascot.png'
import duckMascot from '../../data/winter/mascot-duck.png'
import microsoftLogo from '../../data/winter/logo-microsoft-mark.svg'
import githubLogo from '../../data/winter/logo-github-mark.svg'
import fabricLogo from '../../data/winter/logo-fabric.svg'
import styles from './winterDecor.module.css'

const LIGHT_COUNT = 34

/** Christmas-lights garland across the top — lights up as you progress through the deck. */
export function ChristmasLights({ index, count = LIGHT_COUNT }) {
  const { visibleIndices = [], totalSlides } = useSlides()
  const order = visibleIndices.length ? visibleIndices : Array.from({ length: totalSlides }, (_, i) => i)
  const pos = Math.max(0, order.indexOf(index))
  const litFor = (p) => Math.round(((p + 1) / order.length) * count)
  const lit = litFor(pos)
  const prevLit = pos === 0 ? 0 : litFor(pos - 1)
  const complete = pos === order.length - 1

  return (
    <div className={`${styles.lights} ${complete ? styles.complete : ''}`} aria-hidden="true">
      <svg className={styles.wire} preserveAspectRatio="none" viewBox="0 0 100 10">
        <path d="M0 2 Q 2.5 8 5 2 T 10 2 T 15 2 T 20 2 T 25 2 T 30 2 T 35 2 T 40 2 T 45 2 T 50 2 T 55 2 T 60 2 T 65 2 T 70 2 T 75 2 T 80 2 T 85 2 T 90 2 T 95 2 T 100 2" />
      </svg>
      <ul>
        {Array.from({ length: count }, (_, n) => {
          const state = n >= lit ? styles.off : n >= prevLit ? styles.new : ''
          return (
            <li
              key={n}
              className={`${styles.bulb} ${styles[`b${n % 4}`]} ${state}`}
              style={{ '--n': n, '--k': Math.max(0, n - prevLit) }}
            />
          )
        })}
      </ul>
    </div>
  )
}

/** Gentle canvas snowfall that drifts away from the mouse. Only animates on the active slide. */
export function Snowfall({ index, density = 0.6 }) {
  const ref = useRef(null)
  const { current } = useSlides()
  const exporting = useIsExporting()
  const active = current === index && !exporting

  useEffect(() => {
    if (!active) return undefined
    const canvas = ref.current
    const host = canvas?.parentElement
    if (!canvas || !host) return undefined
    const ctx = canvas.getContext('2d')
    let raf = 0
    let flakes = []
    let w = 0
    let h = 0
    const mouse = { x: -9999, y: -9999 }
    const make = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 0.7 + Math.random() * 2.2,
      vy: 0.3 + Math.random() * 0.9,
      vx: -0.3 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.3 + Math.random() * 0.5,
    })
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = host.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(115, (w * h) / 16500) * density)
      flakes = Array.from({ length: n }, () => make(true))
    }
    const onMove = (e) => {
      const rect = host.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const tick = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += f.vy
        f.x += f.vx + Math.sin(t / 1400 + f.phase) * 0.35
        const dx = f.x - mouse.x
        const dy = f.y - mouse.y
        const d = Math.hypot(dx, dy) || 1
        if (d < 90) {
          f.x += (dx / d) * 1.6
          f.y += (dy / d) * 0.6
        }
        if (f.y > h + 10 || f.x < -20 || f.x > w + 20) Object.assign(f, make(false))
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(235, 246, 255, ${f.alpha})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    resize()
    raf = requestAnimationFrame(tick)
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      ctx.clearRect(0, 0, w, h)
    }
  }, [active, density])

  return <canvas ref={ref} className={styles.snow} aria-hidden="true" />
}

function SantaHat({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true">
      <defs>
        <linearGradient id="winter-hat-red" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ff5a6a" />
          <stop offset="1" stopColor="#c81e36" />
        </linearGradient>
      </defs>
      <path d="M14 70 C 26 30, 60 6, 96 22 C 104 26, 108 40, 104 52 L 92 48 C 90 36, 80 30, 70 32 C 52 36, 40 52, 34 70 Z" fill="url(#winter-hat-red)" />
      <rect x="6" y="62" width="92" height="20" rx="10" fill="#f4f8ff" />
      <circle cx="104" cy="56" r="11" fill="#f4f8ff" />
    </svg>
  )
}

/** Copilot (or rubber duck) mascot wearing a Santa hat. */
export function Mascot({ kind = 'copilot', hat = true, className = '' }) {
  return (
    <span className={`${styles.mascot} ${kind === 'duck' ? styles.duck : ''} ${className}`} aria-hidden="true">
      <img src={kind === 'duck' ? duckMascot : copilotMascot} alt="" className={styles.mascotImg} draggable={false} />
      {hat && <SantaHat className={styles.hat} />}
    </span>
  )
}

/** Microsoft · GitHub · Fabric logo lock-up. */
export function PartnerLogos({ size = 'sm', className = '' }) {
  return (
    <div className={`${styles.logos} ${size === 'md' ? styles.logosMd : styles.logosSm} ${className}`}>
      <img src={microsoftLogo} alt="Microsoft" />
      <span className={styles.divider} />
      <img src={githubLogo} alt="GitHub" />
      <span className={styles.divider} />
      <img src={fabricLogo} alt="Microsoft Fabric" />
    </div>
  )
}

/** Drop-in winter layer: lights garland + snowfall (+ optional floating Copilot). */
export default function WinterDecor({ index, mascot = true }) {
  return (
    <>
      <ChristmasLights index={index} />
      <Snowfall index={index} />
      {mascot && <Mascot className={styles.floating} />}
    </>
  )
}
