import { Mic, Type, Video, Zap } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import Headline from "../Shared/Headline"

function useInView(threshold = 0.15) {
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

const modes = [
  {
    icon: Mic,
    iconBg: 'bg-blue-100',
    iconColor: '#2563eb',
    textColorClass: 'text-blue-600',
    overline: 'Speech Input',
    title: 'Speak. SETU Signs.',
    body: 'Point a microphone at any speaker — in a classroom, a hospital, a courtroom — and SETU translates the spoken words into accurate sign language in real time.',
    chips: ['Nepali', 'English', 'Real-time'],
    chipBg: 'bg-blue-50',
    chipColor: 'text-blue-600',
  },
  {
    icon: Type,
    iconBg: 'bg-sky-100',
    iconColor: '#0ea5e9',
    textColorClass: 'text-sky-500',
    overline: 'Text Input',
    title: 'Write. SETU Signs.',
    body: 'Paste or type any text — an email, a notification, a legal document — and SETU converts it into sign language animation instantly.',
    chips: ['Batch', 'Multilingual'],
    chipBg: 'bg-sky-50',
    chipColor: 'text-sky-700',
  },
  {
    icon: Video,
    iconBg: 'bg-purple-100',
    iconColor: '#7c3aed',
    textColorClass: 'text-purple-600',
    overline: 'Video Input',
    title: 'Record. SETU Signs.',
    body: 'Upload any video. SETU extracts the speech track, processes it, and generates a synchronized sign language overlay — ready to publish.',
    chips: ['Upload', 'Sync', 'Broadcast-ready'],
    chipBg: 'bg-purple-50',
    chipColor: 'text-purple-700',
  },
]

const Solution = () => {
  const { ref, inView } = useInView(0.1)

  const fade = (delay) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms, transform 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms`,
  })

  return (
    <section
      id="solution"
      ref={ref}
      aria-labelledby="solution-heading"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">

          <div className="lg:sticky lg:top-24">
            <div style={fade(0)}>
              <Headline title="The Solution" />
            </div>
            <h2
              id="solution-heading"
              style={{ fontFamily: 'var(--font-family-display)', ...fade(100) }}
              className="text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight mb-6"
            >
              One platform.<br />Three ways to sign.
            </h2>
            <p
              style={fade(200)}
              className="text-[17px] leading-relaxed text-slate-600 mb-8"
            >
              SETU accepts any form of communication input — spoken words, written text, or uploaded video — and translates it instantly into accurate, expressive 3D sign language.
            </p>
            <p
              style={fade(300)}
              className="text-base leading-relaxed text-slate-600 mb-10"
            >
              No interpreter waiting. No communication lag. No one left behind.
            </p>
            <div
              style={fade(400)}
              className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-xl px-4 py-2.5"
            >
              <Zap size={16} className="text-blue-600" />
              <span className="text-xs font-semibold text-blue-600">
                Real-time translation in under 400ms
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {modes.map((m, i) => {
              const Icon = m.icon
              return (
                <div
                  key={i}
                  style={fade(150 + i * 100)}
                  className={`group bg-white border border-slate-200 border-l-3 border-l-transparent rounded-2xl p-7 pl-6.5 cursor-default transition-all duration-200 hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-0.5 ${m.textColorClass} hover:border-l-current`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${m.iconBg}`}>
                      <Icon size={20} color={m.iconColor} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-1">
                        {m.overline}
                      </div>
                      <div className="text-xl font-bold text-slate-900 tracking-tight">
                        {m.title}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 mb-4">
                    {m.body}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {m.chips.map(chip => (
                      <span
                        key={chip}
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${m.chipBg} ${m.chipColor}`}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
export default Solution