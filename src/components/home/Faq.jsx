import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ArrowRight } from 'lucide-react'
import Headline from '../Shared/Headline'
import { faqs } from '../../constants/home/faq'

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

const Faq = () => {
  const { ref, inView } = useInView(0.08)
  const [open, setOpen] = useState(0)

  const fade = (delay) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms, transform 0.55s cubic-bezier(0,0,0.2,1) ${delay}ms`,
  })
  return (
    <section
      id="faqs"
      ref={ref}
      aria-labelledby="faq-heading"
      className="bg-white px-6 py-25"
    >
      <div className="mx-auto max-w-200">
        {/* Header */}
        <div className="mb-14 text-center">
          <div style={fade(0)}>
            <Headline title="FAQ" />
          </div>
          <h2
            style={{ fontFamily: 'var(--font-family-display)' }}
            className="text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight max-w-5xl"
          >
            Quick answers.
          </h2>
        </div>

        <div style={fade(200)}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border-b border-slate-200"
            >
              <button
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-q-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors duration-150"
              >
                <span className="text-[17px] font-semibold leading-relaxed tracking-tight text-slate-900">
                  {faq.q}
                </span>
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] transition-all duration-150 ${open === i
                    ? 'border-blue-200 bg-blue-50'
                    : 'border-slate-200 bg-transparent hover:border-slate-300'
                    }`}
                >
                  <ChevronDown
                    size={15}
                    color={open === i ? '#2563eb' : '#94a3b8'}
                    className={`transition-transform duration-200 ${open === i ? 'rotate-180' : 'rotate-0'
                      }`}
                  />
                </div>
              </button>

              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                style={{ maxHeight: open === i ? '300px' : '0px' }}
                className="overflow-hidden transition-[max-height] duration-300 ease-out"
              >
                <p className="pr-11 pb-6 text-[15px] leading-[1.7] text-slate-600">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          style={fade(400)}
          className="mt-12 flex flex-wrap items-center justify-center gap-2 text-center text-sm"
        >
          <span className="text-slate-500">Still have questions?</span>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.25 font-semibold text-blue-600 no-underline hover:underline"
          >
            Contact our team <ArrowRight size={13} />
          </a>

          <span className="text-slate-300">·</span>

          <a
            href="#demo"
            className="inline-flex items-center gap-1.25 font-semibold text-blue-600 no-underline hover:underline"
          >
            Try the demo <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </section>
  )
}
export default Faq