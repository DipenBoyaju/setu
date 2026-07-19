import { useEffect, useRef, useState } from 'react'
import Headline from '../Shared/Headline'
import { cases } from '../../constants/home/useCases'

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

const UseCases = () => {
  const { ref, inView } = useInView(0.08)

  const fade = (delay) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms, transform 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms`,
  })

  return (
    <section
      id="use-cases"
      ref={ref}
      aria-labelledby="usecases-heading"
      className="bg-white px-6 py-25"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header row */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div style={fade(0)}>
              <Headline title="Use Cases" />
            </div>
            <h2
              style={{ fontFamily: 'var(--font-family-display)' }}
              className="text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight max-w-5xl"
            >
              Wherever people communicate,<br />SETU belongs.
            </h2>
          </div>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => {
            const Icon = c.icon
            return (
              <article
                key={i}
                style={fade(100 + i * 70)}
                className="group flex cursor-default flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_8px_32px_rgba(15,23,42,0.09)]"
              >
                {/* Image area */}
                <div
                  style={{ backgroundColor: c.imgColor }}
                  className="relative h-40 overflow-hidden"
                >
                  <img
                    src={`https://images.unsplash.com/${c.image}?w=600&h=320&fit=crop&auto=format`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-linear-to-b from-transparent to-slate-900/30 via-transparent" />
                </div>

                {/* Content area */}
                <div className="flex flex-1 flex-col p-5 pb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <div
                      style={{ backgroundColor: c.badgeBg }}
                      className="flex h-7 w-7 items-center justify-center rounded-md"
                    >
                      <Icon size={14} color={c.badgeColor} />
                    </div>
                    <span
                      style={{ color: c.badgeColor }}
                      className="text-[11px] font-bold tracking-wider uppercase"
                    >
                      {c.badge}
                    </span>
                  </div>

                  <h3 className="mb-2.5 text-base font-bold tracking-tight text-slate-900">
                    {c.title}
                  </h3>

                  <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {c.body}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
export default UseCases