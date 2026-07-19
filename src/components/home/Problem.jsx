import { useEffect, useRef, useState } from "react"
import Headline from "../Shared/Headline";

function useInView(threshold = 0.2) {
  const ref = useRef(null);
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

function AnimatedStat({ value, label }) {
  return (
    <div className="text-center">
      <div className="text-[clamp(40px,5vw,56px)] font-extrabold text-blue-600 tracking-tighter leading-none">
        {value}
      </div>
      <div className="text-xs text-slate-500 mt-2 leading-relaxed max-w-40 mx-auto">
        {label}
      </div>
    </div>
  )
}

const Problem = () => {
  const { ref, inView } = useInView(0.15)
  const fade = (delay) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.6s cubic-bezier(0,0,0.2,1) ${delay}ms, transform 0.6s cubic-bezier(0,0,0.2,1) ${delay}ms`,
  })

  return (
    <section
      id="problem"
      ref={ref}
      aria-labelledby="problem-heading"
      className="bg-slate-50 py-24 px-6 relative"
    >
      <div className="max-w-175 mx-auto text-center">

        {/* Section Overline */}
        <div style={fade(0)}>
          <Headline title="The Problem" />
        </div>

        {/* Heading */}
        <h2
          id="problem-heading"
          style={{ fontFamily: 'var(--font-family-display)', ...fade(100) }}
          className="text-4xl lg:text-6xl font-bold text-ink leading-tight tracking-tight mb-6"
        >
          70 million people.<br />One broken conversation.
        </h2>

        {/* Core Paragraphs */}
        <p
          style={fade(200)}
          className="text-[17px] leading-[1.78] text-slate-600 mb-6"
        >
          Over 70 million people worldwide use sign language as their primary form of communication. Yet in hospitals, courtrooms, classrooms, and workplaces — they are still being asked to wait for a human interpreter who may never arrive.
        </p>

        <p
          style={fade(300)}
          className="text-[17px] leading-[1.78] text-slate-600 mb-12"
        >
          This is not a technology problem. It has always been a human one. SETU exists because that wait is too long — and the cost of it, a missed diagnosis, a failed hearing, a child left behind in class, is too high.
        </p>

        {/* Highlight Callout Band */}
        <div
          style={fade(400)}
          className="py-8 border-t border-b border-slate-200 mb-12"
        >
          <p className="text-[clamp(22px,3vw,30px)] font-bold text-slate-900 tracking-tight leading-[1.3] m-0">
            The world speaks.<br />
            <span className="text-blue-600">It's time it also signs.</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div
          style={fade(500)}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          role="list"
          aria-label="Key statistics"
        >
          <div role="listitem">
            <AnimatedStat value="70M+" label="Deaf and Hard-of-Hearing people worldwide" delay={0} />
          </div>
          <div role="listitem">
            <AnimatedStat value="300+" label="Sign language variants used globally" delay={100} />
          </div>
          <div role="listitem">
            <AnimatedStat value="1 in 4" label="Adults will experience hearing loss in their lifetime" delay={200} />
          </div>
        </div>

      </div>
    </section>
  )
}
export default Problem