import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Cursor() {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Lagged ring follows slightly behind the dot
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 28 })
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 28 })

  const [hovered, setHovered] = useState(false)
  const [hidden, setHidden]   = useState(false)

  useEffect(() => {
    const onMove  = (e: MouseEvent) => { mouseX.set(e.clientX); mouseY.set(e.clientY) }
    const onLeave = () => setHidden(true)
    const onEnter = () => setHidden(false)

    const addHover = () => {
      document.querySelectorAll('a,button,[role="button"]').forEach(el => {
        el.addEventListener('mouseenter', () => setHovered(true))
        el.addEventListener('mouseleave', () => setHovered(false))
      })
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    addHover()

    // Re-attach when DOM changes
    const obs = new MutationObserver(addHover)
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      obs.disconnect()
    }
  }, [mouseX, mouseY])

  if (typeof window === 'undefined') return null
  if (window.matchMedia('(pointer: coarse)').matches) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-lime pointer-events-none z-[99999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          width:  hovered ? 10 : 6,
          height: hovered ? 10 : 6,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ width: { duration: 0.18 }, height: { duration: 0.18 } }}
      />
      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-lime/50 pointer-events-none z-[99998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: hidden ? 0 : 1,
        }}
        animate={{ width: hovered ? 48 : 30, height: hovered ? 48 : 30 }}
        transition={{ duration: 0.22 }}
      />
    </>
  )
}
