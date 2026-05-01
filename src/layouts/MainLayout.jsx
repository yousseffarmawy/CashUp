import Navigation from '../components/Navigation'
import ParticleBackground from '../components/ParticleBackground'

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <ParticleBackground />
      <Navigation />
      <main className="relative z-10 pt-16">
        {children}
      </main>
    </div>
  )
}
