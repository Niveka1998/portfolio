import { useEffect, useState } from 'react'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [dot, setDot] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    let animId
    const follow = () => {
      setDot((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }))
      animId = requestAnimationFrame(follow)
    }
    animId = requestAnimationFrame(follow)
    return () => cancelAnimationFrame(animId)
  }, [pos])

  useEffect(() => {
    const over = () => setHovered(true)
    const out = () => setHovered(false)
    const interactives = document.querySelectorAll('a, button, [data-cursor]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', over)
      el.addEventListener('mouseleave', out)
    })
    return () => {
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', over)
        el.removeEventListener('mouseleave', out)
      })
    }
  }, [])

  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: pos.y,
          left: pos.x,
          width: hovered ? 40 : 8,
          height: hovered ? 40 : 8,
          borderRadius: '50%',
          background: hovered ? 'transparent' : 'var(--blue-500)',
          border: hovered ? '1.5px solid var(--blue-500)' : 'none',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.2s, height 0.2s, background 0.2s, border 0.2s',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'normal',
        }}
      />
      <div
        style={{
          position: 'fixed',
          top: dot.y,
          left: dot.x,
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: 'var(--blue-400)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: 0.6,
        }}
      />
    </>
  )
}
