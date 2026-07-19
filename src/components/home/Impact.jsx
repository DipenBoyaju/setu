import { motion } from 'framer-motion'
import StatCard from './StatCard'

const stats = [
  {
    value: 470,
    suffix: 'M+',
    label: 'Deaf & Hard-of-Hearing people worldwide',
    sub: 'WHO estimates 470 million people live with disabling hearing loss globally.',
    color: 'text-primary',
  },
  {
    value: 984,
    suffix: '/1000',
    label: 'Translation accuracy score on benchmark datasets',
    sub: 'Validated across ISL, ASL, and BSL with native Deaf signer verification.',
    color: 'text-success',
    display: '98.4%',
  },
  {
    value: 80,
    suffix: 'ms',
    label: 'Average end-to-end latency',
    sub: 'From spoken word to first rendered animation frame — imperceptibly fast.',
    color: 'text-accent',
    prefix: '<',
  },
  {
    value: 5,
    suffix: '+',
    label: 'Sign language variants supported',
    sub: 'ISL, ASL, BSL, Auslan, LSF, and 45+ more regional variants.',
    color: 'text-violet-400',
  },
]

const Impact = () => {
  return (
    <section className="py-28 px-6 lg:px-8 bg-ink overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary/70 mb-4">
            Impact
          </span>
          <h2
            style={{ fontFamily: 'var(--font-family-display)' }}
            className="text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight mb-5"
          >
            The numbers behind the mission.
          </h2>
          <p className="text-base text-slate-400 max-w-lg mx-auto">
            Accessibility is not optional. These are the people SETU exists to serve.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
export default Impact