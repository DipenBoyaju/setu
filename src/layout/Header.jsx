import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About Us', to: '#what-is-setu' },
  { label: 'How it Works', to: '#how-it-works' },
  { label: 'Features', to: '#features' },
  { label: 'Languages', to: '#languages' },
  { label: 'Use Cases', to: '#use-cases' },
  { label: 'Faqs', to: '#faqs' },
]

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const handleScrollIntersection = () => {
      const scrollPosition = window.scrollY + 80

      if (window.scrollY < 50) {
        setActiveSection('')
        return
      }

      for (const link of links) {
        const element = document.querySelector(link.to)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.to)
            break
          }
        }
      }
    }

    handleScrollIntersection()

    window.addEventListener('scroll', handleScrollIntersection, { passive: true })
    return () => window.removeEventListener('scroll', handleScrollIntersection)
  }, [])

  const handleScroll = (e, targetId) => {
    e.preventDefault()
    setMobileOpen(false)

    const targetElement = document.querySelector(targetId)
    if (targetElement) {
      const headerOffset = 64
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })

      window.history.pushState(null, '', targetId)
      setActiveSection(targetId)
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/90 backdrop-blur-md border-border shadow-sm'
          : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
              window.history.pushState(null, '', ' ')
              setActiveSection('')
            }}
            className="flex items-center gap-2.5"
          >
            <span
              style={{ fontFamily: 'var(--font-family-display)' }}
              className="text-xl font-bold text-ink tracking-tight"
            >
              SETU
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.to}
                onClick={(e) => handleScroll(e, l.to)}
                className={`text-sm font-medium transition-colors duration-200 ${activeSection === l.to ? 'text-primary' : 'text-muted hover:text-ink'
                  }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, '#contact')}
              className="text-sm font-medium text-muted hover:text-ink transition-colors duration-200"
            >
              Contact
            </a>
            <a
              href="#demo"
              onClick={(e) => handleScroll(e, '#demo')}
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Request Demo
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2.5 7h9M8 4l3.5 3L8 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-surface transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-0.5 bg-ink origin-center"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block w-5 h-0.5 bg-ink"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="block w-5 h-0.5 bg-ink origin-center"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu panel overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-white border-b border-border shadow-lg md:hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.to}
                  onClick={(e) => handleScroll(e, l.to)}
                  className={`text-base font-medium py-1 ${activeSection === l.to ? 'text-primary' : 'text-ink'
                    }`}
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2 border-t border-border flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={(e) => handleScroll(e, '#contact')}
                  className="text-sm font-medium text-muted"
                >
                  Contact
                </a>
                <a
                  href="#demo"
                  onClick={(e) => handleScroll(e, '#demo')}
                  className="inline-flex items-center justify-center bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
                >
                  Request Demo
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header