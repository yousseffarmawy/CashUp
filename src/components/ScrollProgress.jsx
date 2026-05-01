import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const scrolled = window.scrollY
      const percentage = totalHeight > 0 ? (scrolled / totalHeight) * 100 : 0
      setProgress(percentage)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 z-50"
      style={{
        width: `${progress}%`,
        boxShadow: '0 0 10px rgba(16, 185, 129, 0.8)',
        transition: 'width 0.1s ease-out'
      }}
    />
  )
}
