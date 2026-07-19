import { useEffect, useRef, useState } from 'react'
import { MessageSquare, Cpu, Box, Play, Clock, Shield, Globe } from 'lucide-react'
import Headline from '../Shared/Headline'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, inView }
}

const steps = [
  { num: 1, icon: MessageSquare, color: '#2563eb', bg: '#dbeafe', title: 'Input', subtitle: 'Speech, Text, or Video', body: 'Any communication mode — spoken, written, or recorded.' },
  { num: 2, icon: Cpu, color: '#7c3aed', bg: '#ede9fe', title: 'AI Processing', subtitle: 'NLP + Sign Mapping', body: 'Transformer-based language models map semantics to sign language grammar.' },
  { num: 3, icon: Box, color: '#0ea5e9', bg: '#e0f2fe', title: 'Synthesis', subtitle: '3D Pose Generation', body: 'Skeletal poses and facial grammar are generated with linguistic precision.' },
  { num: 4, icon: Play, color: '#22c55e', bg: '#dcfce7', title: 'Output', subtitle: 'Live 3D Avatar', body: '60fps 3D avatar signs your content in real time — ready to display anywhere.' },
]

const trustItems = [
  { icon: Clock, text: 'Translation in under 400ms', color: '#2563eb' },
  { icon: Shield, text: 'No data stored by default', color: '#7c3aed' },
  { icon: Globe, text: 'Works in NSL (Nepali Sign Language) — Others coming soon!', color: '#0ea5e9' },
]

const HowItWorks = () => {
  const { ref, inView } = useInView(0.1)

  const fadeStyles = (delay) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms, transform 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms`,
  })

  return (
    <section
      id="how-it-works"
      ref={ref}
      aria-labelledby="how-heading"
      className="bg-slate-50 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <div style={fadeStyles(0)}>
            <Headline title="The Process" />
          </div>
          <h2
            id="how-heading"
            style={{ fontFamily: 'var(--font-family-display)', ...fadeStyles(100) }}
            className="text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight mb-6"
          >
            From any input to signed output<br />in four steps.
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-4 gap-8 md:gap-0 list-none p-0 mb-12 relative">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <li
                key={i}
                style={fadeStyles(100 + i * 120)}
                className="flex flex-col sm:flex-col md:flex-col items-center text-center md:px-4 relative project-step-item"
              >
                {i < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute top-7 left-[calc(50%+28px)] right-[calc(-50%+28px)] h-0.5 z-0"
                    style={{
                      background: `linear-gradient(90deg, ${step.color}40, ${steps[i + 1].color}40)`,
                    }}
                  >
                    <div
                      className="absolute -top-1.25 -right-1.5 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"
                      style={{ borderLeft: `8px solid ${steps[i + 1].color}60` }}
                    />
                  </div>
                )}

                <div className="relative z-10 mb-5 shrink-0">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: step.bg, border: `2px solid ${step.color}30` }}
                  >
                    <Icon size={24} color={step.color} />
                  </div>
                  <div
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white"
                    style={{ background: step.color }}
                  >
                    {step.num}
                  </div>
                </div>

                <div className="text-base font-bold text-slate-900 mb-1">{step.title}</div>
                <div
                  className="text-xs font-semibold mb-2.5 tracking-wide"
                  style={{ color: step.color }}
                >
                  {step.subtitle}
                </div>
                <p className="text-[13px] leading-relaxed text-slate-500 m-0 max-w-sm">
                  {step.body}
                </p>
              </li>
            )
          })}
        </ol>

        <div
          style={fadeStyles(600)}
          className="bg-white border border-slate-200 rounded-xl p-5 md:py-5 md:px-8 flex flex-wrap items-center justify-center gap-y-4 md:gap-0"
        >
          {trustItems.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={i}
                className={`flex items-center gap-2.5 px-8 w-full sm:w-auto justify-center sm:justify-start
                  ${i < trustItems.length - 1 ? 'md:border-r md:border-slate-200' : ''}`}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: item.color + '15' }}
                >
                  <Icon size={15} color={item.color} />
                </div>
                <span className="text-sm font-medium text-slate-600 whitespace-nowrap">
                  {item.text}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks