import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const StatCard = ({ value, suffix, label, sub, color, display, prefix, delay }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const start = performance.now()
    const raf = (now) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(ease * value))
      if (progress < 1) requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="flex flex-col items-start p-8 bg-ink hover:bg-white/3 transition-colors duration-300"
    >
      <div className="mb-4">
        <span
          style={{ fontFamily: 'var(--font-family-display)' }}
          className={`text-5xl font-extrabold ${color} tabular-nums`}
        >
          {display ? (inView ? display : '0') : `${prefix ?? ''}${count}${suffix}`}
        </span>
      </div>
      <p className="text-sm font-semibold text-white mb-2 leading-snug">{label}</p>
      <p className="text-xs text-slate-500 leading-relaxed">{sub}</p>
    </motion.div>
  )
}
export default StatCard