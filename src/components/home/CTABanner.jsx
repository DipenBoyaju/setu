import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const assurances = [
  'No signup required for the demo',
  'Free 30-day pilot for qualifying organizations · No credit card required',
  'Response within 2 business days',
]

const CTABanner = () => {
  return (
    <section
      id="demo"
      className="py-28 px-6 lg:px-8 bg-primary relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.06) 0%, transparent 60%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-white/10"
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mb-6">
            Get started with SETU
          </p>
          <h2
            id="cta-heading"
            style={{ fontFamily: 'var(--font-family-display)' }}
            className="text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6"
          >
            Ready to make your platform{' '}
            <br className="hidden sm:block" />
            accessible to everyone?
          </h2>
          <p className="text-blue-100 text-base leading-relaxed max-w-2xl mx-auto mb-10">
            Whether you're a hospital, a school, a government agency, or a developer
            building the next great app — SETU has the tools to make your platform
            genuinely inclusive. Let's talk.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:demo@setu.ai"
              className="inline-flex items-center gap-2 bg-white text-primary font-bold text-sm px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
            >
              Try the Live Demo
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4.5l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#developers"
              className="inline-flex items-center gap-2 text-white/90 font-semibold text-sm border border-white/30 px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
            >
              Request a Demo
            </a>
          </div>
          <div className="flex items-center justify-center gap-4 flex-wrap mt-6 text-xs text-blue-200/70">
            {
              assurances.map((a, i) => (
                <div className="flex items-center gap-2" key={i}>
                  <Check size={14} color="#93c5fd" />
                  <p className="mt-8 text-xs text-blue-200/70" >
                    Free 30-day pilot for qualifying organizations · No credit card required
                  </p>
                </div>
              ))
            }
          </div>
        </motion.div>
      </div>
    </section>
  )
}
export default CTABanner