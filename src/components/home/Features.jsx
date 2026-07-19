import { motion } from 'framer-motion'
import Headline from '../Shared/Headline'

const features = [
  {
    title: 'Real-time Translation',
    description:
      'Sub-80ms latency ensures conversations flow naturally. No perceptible delay between spoken word and signed output.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    tag: 'Performance',
  },
  {
    title: 'Expressive 3D Avatar',
    description:
      'Our 3D avatars are trained on motion-captured data from native signers, producing natural, expressive movements.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <circle cx="12" cy="5" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 21V14l-3-4M16 21V14l3-4M8 14h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    tag: 'Quality',
  },
  {
    title: 'Multi-modal Input',
    description:
      'Speak, type, or upload a video. SETU handles all three input modalities with the same high-accuracy output.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <path d="M12 2a4 4 0 014 4v4a4 4 0 01-8 0V6a4 4 0 014-4z" stroke="currentColor" strokeWidth="1.5" />
        <rect x="3" y="10" width="6" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="15" y="10" width="6" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 19v2M18 19v2M9 14h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    tag: 'Flexibility',
  },
  {
    title: 'Privacy First',
    description:
      'No audio or video stored by default. GDPR-aligned. Relevant for healthcare and government use.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <path
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 11l2 2 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    tag: 'Privacy',
  },
  {
    title: 'Works Offline',
    description:
      'Lightweight model option for low-connectivity environments — schools, rural clinics, field operations.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
        <path
          d="M2 2l20 20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M12 18h.01M8.5 14.5a5 5 0 017 0M5 11a10 10 0 014.5-2.5m4.3 0c1.9.4 3.6 1.3 4.9 2.5M1.5 7.5a15 15 0 016-3.5m7 0a15 15 0 016 3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    tag: 'Offline',
  },
  // {
  //   title: '50+ Sign Languages',
  //   description:
  //     'From Indian Sign Language to American, British, and beyond. SETU supports over 50 regional sign language variants.',
  //   icon: (
  //     <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
  //       <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
  //       <path d="M2.5 12h19M12 2.5a17 17 0 010 19M12 2.5a17 17 0 000 19" stroke="currentColor" strokeWidth="1.5" />
  //     </svg>
  //   ),
  //   tag: 'Global',
  // },
]

const tagColors = {
  Performance: 'text-blue-600 bg-blue-50',
  Quality: 'text-purple-600 bg-purple-50',
  Flexibility: 'text-orange-600 bg-orange-50',
  Privacy: 'text-green-600 bg-green-50',
  Offline: 'text-slate-600 bg-slate-100',
  Global: 'text-sky-600 bg-sky-50',
  Intelligence: 'text-indigo-600 bg-indigo-50',
  Security: 'text-rose-600 bg-rose-50',
}

const Features = () => {
  return (
    <section id="features" className="py-28 px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <Headline title="Features" />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              style={{ fontFamily: 'var(--font-family-display)' }}
              className="text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight max-w-2xl"
            >
              Built for the places where
              communication matters most.
            </h2>
            <p className="text-sm text-muted max-w-xs leading-relaxed">
              Every feature is engineered to make sign language translation
              seamless, accurate, and deeply human.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl border border-border hover:border-primary/20 hover:bg-primary-light/20 transition-all duration-300 cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-surface border border-border flex items-center justify-center text-muted group-hover:text-primary group-hover:bg-primary-light group-hover:border-blue-100 transition-all duration-300 mb-4">
                {f.icon}
              </div>
              <span
                className={`inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full mb-3 ${tagColors[f.tag]}`}
              >
                {f.tag}
              </span>
              <h3
                style={{ fontFamily: 'var(--font-family-display)' }}
                className="text-sm font-bold text-ink mb-2 leading-snug"
              >
                {f.title}
              </h3>
              <p className="text-xs text-muted leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Features