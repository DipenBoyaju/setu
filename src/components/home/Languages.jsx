import { useEffect, useRef, useState } from 'react'
import Headline from '../Shared/Headline'

function useInView(threshold = 0.1) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

const languages = [
  { flag: 'NP', name: 'Nepali Sign Language', abbr: 'NSL', status: 'available' },
  { flag: '🇺🇸', name: 'American Sign Language', abbr: 'ASL', status: 'coming' },
  { flag: '🇮🇳', name: 'Indian Sign Language', abbr: 'ISL', status: 'coming' },
  { flag: '🇬🇧', name: 'British Sign Language', abbr: 'BSL', status: 'coming' },
]

const Languages = () => {
  const { ref, inView } = useInView(0.1)

  const fade = (delay) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(16px)',
    transition: `opacity 0.5s cubic-bezier(0,0,0.2,1) ${delay}ms, transform 0.5s cubic-bezier(0,0,0.2,1) ${delay}ms`,
  })
  return (
    <section
      id="languages"
      ref={ref}
      aria-labelledby="languages-heading"
      className="bg-slate-50 px-6 py-25"
    >
      <div className="mx-auto max-w-260">
        <div className="mb-14 text-center">
          <div style={fade(0)}>
            <Headline title="Languages" />
          </div>
          <h2
            id="solution-heading"
            style={{ fontFamily: 'var(--font-family-display)', ...fade(100) }}
            className="text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight mb-6"
          >
            Supporting sign languages<br />where people need them most.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
          {languages.map((lang, i) => (
            <div
              key={i}
              style={fade(100 + i * 50)}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4.5 py-4 transition-all duration-150 ease-in-out hover:border-blue-200 hover:shadow-[0_2px_12px_rgba(37,99,235,0.06)]"
            >
              <span
                role="img"
                aria-label={`${lang.name} flag`}
                className="shrink-0 text-[22px]"
              >
                {lang.flag}
              </span>

              <div className="min-w-0 flex-1">
                <div className="overflow-hidden text-ellipsis whitespace-nowrap text-xs font-semibold text-slate-900">
                  {lang.name}
                </div>
                <div className="text-[11px] font-medium text-slate-400">
                  {lang.abbr}
                </div>
              </div>

              <div
                className={`shrink-0 whitespace-nowrap rounded-md px-2 py-0.75 text-[10px] font-bold tracking-wider ${lang.status === 'available'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-amber-100 text-amber-700'
                  }`}
              >
                {lang.status === 'available' ? 'Available' : 'Coming Soon'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Languages