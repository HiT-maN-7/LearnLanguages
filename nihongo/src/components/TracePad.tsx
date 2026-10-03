import { Eraser } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { KanaFont } from '../lib/settings'

const SIZE = 280
const FONTS: Record<KanaFont, string> = {
  textbook: '"Klee One"',
  mincho: '"Shippori Mincho"',
  gothic: '"Zen Kaku Gothic New"',
}

/** Trace over a faded guide. No stroke-order grading yet; it's muscle-memory practice. */
export function TracePad({ guide, font }: { guide: string; font: KanaFont }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const last = useRef<{ x: number; y: number } | null>(null)

  const clear = () => {
    const c = canvas.current
    const ctx = c?.getContext('2d')
    if (!c || !ctx) return
    const dpr = window.devicePixelRatio || 1
    c.width = SIZE * dpr
    c.height = SIZE * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const css = getComputedStyle(c)
    ctx.clearRect(0, 0, SIZE, SIZE)
    // 田-style practice grid, like a Japanese workbook.
    ctx.strokeStyle = css.getPropertyValue('--grid').trim()
    ctx.lineWidth = 1
    ctx.setLineDash([3, 5])
    ctx.beginPath()
    ctx.moveTo(SIZE / 2, 0); ctx.lineTo(SIZE / 2, SIZE)
    ctx.moveTo(0, SIZE / 2); ctx.lineTo(SIZE, SIZE / 2)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.fillStyle = css.getPropertyValue('--guide').trim()
    ctx.font = `${guide.length > 1 ? 130 : 210}px ${FONTS[font]}, "Zen Kaku Gothic New", sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(guide, SIZE / 2, SIZE / 2 + 10)
  }

  useEffect(() => {
    clear()
    // Web fonts load lazily; redraw once the guide's font is ready.
    document.fonts?.load(`210px ${FONTS[font]}`, guide).then(clear).catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guide, font])

  const pos = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE }
  }
  const down = (e: React.PointerEvent) => {
    canvas.current!.setPointerCapture(e.pointerId)
    drawing.current = true
    last.current = pos(e)
  }
  const move = (e: React.PointerEvent) => {
    if (!drawing.current || !last.current) return
    const ctx = canvas.current!.getContext('2d')!
    const p = pos(e)
    ctx.strokeStyle = getComputedStyle(canvas.current!).getPropertyValue('--ink-stroke').trim()
    // Pressure-ish: faster strokes get thinner, like a brush pen.
    const dist = Math.hypot(p.x - last.current.x, p.y - last.current.y)
    ctx.lineWidth = Math.max(6, 12 - dist * 0.25)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(last.current.x, last.current.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    last.current = p
  }
  const up = () => {
    drawing.current = false
    last.current = null
  }

  return (
    <div className="tracepad">
      <canvas ref={canvas} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-label={`Tracing pad for ${guide}`} />
      <button type="button" className="btn ghost sm" onClick={clear}><Eraser size={15} /> Clear</button>
    </div>
  )
}
