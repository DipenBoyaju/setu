import { motion } from 'framer-motion'
import { Mic, FileText, Video } from 'lucide-react'
import Headline from '../Shared/Headline'

const capabilities = [
  {
    icon: Mic,
    title: 'Speech to Sign',
    desc: 'Live audio is captured, transcribed, and rendered as fluid 3D sign language animations.',
  },
  {
    icon: FileText,
    title: 'Text to Sign',
    desc: 'Type or paste any text and watch it come alive as expressive, natural-looking sign language.',
  },
  {
    icon: Video,
    title: 'Video to Sign',
    desc: 'Upload or stream video content and get accessible sign language overlays automatically generated.',
  },
]

const WhatIsSetu = () => {
  return (
    <section className="py-28 px-6 lg:px-8 bg-white" id="what-is-setu">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <Headline title="What is SETU?" />
            <h2
              style={{ fontFamily: 'var(--font-family-display)' }}
              className="text-4xl lg:text-5xl font-bold text-ink leading-tight tracking-tight mb-6"
            >
              The bridge between{' '}
              <em className="not-italic text-primary">spoken</em> and{' '}
              <em className="not-italic text-accent">signed</em> language.
            </h2>
            <p className="text-base text-muted leading-relaxed mb-10 max-w-lg">
              SETU (Sanskrit for "bridge") is an AI-powered platform that makes
              communication universally accessible. Using advanced neural networks and
              biomechanically accurate 3D rendering, SETU translates spoken or written
              language into Indian Sign Language and beyond — in real time.
            </p>
            <div className="flex flex-col gap-5">
              {capabilities.map((cap, i) => {
                const IconComponent = cap.icon;
                return (
                  <motion.div
                    key={cap.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.2, duration: 0.5 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-lg shrink-0 mt-0.5">
                      <IconComponent className='text-zinc-600' size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink mb-1">{cap.title}</p>
                      <p className="text-sm text-muted leading-relaxed">{cap.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden bg-linear-to-br from-blue-50 to-sky-50 border border-blue-100 aspect-square flex items-center justify-center">
              <svg viewBox="0 0 400 400" width="100%" className="max-w-sm mx-auto p-8">

                <line x1="80" y1="200" x2="200" y2="200" stroke="#BFDBFE" strokeWidth="2" strokeDasharray="6 4" />
                <line x1="200" y1="200" x2="320" y2="200" stroke="#BFDBFE" strokeWidth="2" strokeDasharray="6 4" />

                <rect x="30" y="160" width="100" height="80" rx="16" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
                <text x="80" y="192" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="Inter, sans-serif" fontWeight="500">Speech</text>
                {[0, 1, 2, 3, 4].map((i) => (
                  <rect key={i} x={44 + i * 14} y={196 + [4, 8, 14, 6, 10][i]} width="8" height={[12, 8, 4, 10, 8][i]} rx="2" fill="#2563EB" opacity="0.7" />
                ))}

                <circle cx="200" cy="200" r="52" fill="white" stroke="#BFDBFE" strokeWidth="2" />
                <circle cx="200" cy="200" r="42" fill="#EFF6FF" />
                <circle cx="200" cy="200" r="18" fill="#2563EB" />

                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180
                  const x1 = 200 + 20 * Math.cos(rad)
                  const y1 = 200 + 20 * Math.sin(rad)
                  const x2 = 200 + 40 * Math.cos(rad)
                  const y2 = 200 + 40 * Math.sin(rad)
                  return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#93C5FD" strokeWidth="1.5" />
                })}
                <text x="200" y="204" textAnchor="middle" fontSize="9" fill="white" fontFamily="var(--font-family-display)" fontWeight="700">SETU</text>
                <text x="200" y="215" textAnchor="middle" fontSize="7" fill="white" opacity="0.8" fontFamily="Inter, sans-serif">AI</text>

                <rect x="270" y="160" width="100" height="80" rx="16" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
                <text x="320" y="185" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="Inter, sans-serif" fontWeight="500">Sign Language</text>

                <circle cx="320" cy="206" r="9" fill="#93C5FD" />
                <rect x="314" y="214" width="12" height="14" rx="4" fill="#2563EB" />
                <path d="M 314,218 Q 307,212 305,208" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M 326,218 Q 333,210 335,206" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" fill="none" />

                <rect x="270" y="250" width="100" height="24" rx="12" fill="#2563EB" />
                <text x="320" y="266" textAnchor="middle" fontSize="10" fill="white" fontFamily="Inter, sans-serif" fontWeight="600">NSL · ISL · ASL</text>

                <rect x="155" y="265" width="90" height="26" rx="13" fill="#22C55E" opacity="0.12" />
                <rect x="155" y="265" width="90" height="26" rx="13" stroke="#22C55E" strokeWidth="1.5" />
                <text x="200" y="282" textAnchor="middle" fontSize="10" fill="#15803D" fontFamily="Inter, sans-serif" fontWeight="600">98.4% Accuracy</text>

                <path d="M 80,250 Q 80,320 200,320 Q 320,320 320,250" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="5 3" fill="none" />
                <text x="200" y="345" textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="Inter, sans-serif">Text · Video inputs also supported</text>
              </svg>
            </div>

            {/* <div className="absolute -bottom-4 -left-4 bg-white border border-border rounded-2xl px-4 py-3 shadow-sm">
              <p className="text-xs text-muted font-medium">Sign Languages</p>
              <p
                className="text-2xl font-bold text-ink"
                style={{ fontFamily: 'var(--font-family-display)' }}
              >
                1
              </p>
            </div> */}
            <div className="absolute -top-4 -right-4 bg-white border border-border rounded-2xl px-4 py-3 shadow-sm">
              <p className="text-xs text-muted font-medium">Real-time latency</p>
              <p
                className="text-2xl font-bold text-primary"
                style={{ fontFamily: 'var(--font-family-display)' }}
              >
                &lt;80ms
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
export default WhatIsSetu