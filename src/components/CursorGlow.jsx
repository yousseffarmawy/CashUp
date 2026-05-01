import { useEffect, useState } from 'react'

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      {isVisible && (
        <div
          className="fixed w-8 h-8 pointer-events-none mix-blend-screen z-50"
          style={{
            left: `${position.x - 16}px`,
            top: `${position.y - 16}px`,
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.8) 0%, rgba(16, 185, 129, 0.3) 70%, transparent 100%)',
            borderRadius: '50%',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.6)',
            transition: 'none'
          }}
        />
      )}
    </>
  )
}
