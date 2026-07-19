import { useEffect, useState } from "react"

const phrases = [
  'Hello, how are you today?',
  'Welcome to our hospital.',
  'Your appointment is confirmed.',
  'Please follow me this way.',
]

const handPositions = [
  { lx: 58, ly: 160, rx: 142, ry: 130, lrot: -10, rrot: 20 },
  { lx: 52, ly: 150, rx: 148, ry: 120, lrot: 15, rrot: -25 },
  { lx: 62, ly: 155, rx: 138, ry: 140, lrot: -20, rrot: 10 },
  { lx: 55, ly: 158, rx: 145, ry: 125, lrot: 5, rrot: -15 },
]

const ProductMockup = () => {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [poseIdx, setPoseIdx] = useState(0)
  const [typing, setTyping] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [translating, setTranslating] = useState(false)

  useEffect(() => {
    const phrase = phrases[phraseIdx]
    let i = 0
    setTyping('')
    setIsTyping(true)
    setTranslating(false)

    const typeInterval = setInterval(() => {
      setTyping(phrase.slice(0, i + 1))
      i++
      if (i >= phrase.length) {
        clearInterval(typeInterval)
        setIsTyping(false)
        setTimeout(() => {
          setTranslating(true)
          setTimeout(() => {
            setPoseIdx((p) => (p + 1) % handPositions.length)
          }, 600)
          setTimeout(() => {
            setTranslating(false)
            setPhraseIdx((p) => (p + 1) % phrases.length)
          }, 2800)
        }, 400)
      }
    }, 45)

    return () => clearInterval(typeInterval)
  }, [phraseIdx])

  const pose = handPositions[poseIdx]
  return (
    <div
      className="w-full rounded-2xl overflow-hidden border border-border bg-white"
      style={{ boxShadow: '0 20px 60px -12px rgba(0,0,0,0.12), 0 4px 16px -4px rgba(0,0,0,0.06)' }}
      role="img"
      aria-label="SETU product interface showing real-time sign language translation"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface">
        <span className="w-3 h-3 rounded-full bg-red-400" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-yellow-400" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-green-400" aria-hidden="true" />
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 bg-white border border-border rounded-md px-3 py-1 text-xs text-muted">
            <span className="w-2 h-2 rounded-full bg-success" />
            setu.prateekinnovations.com — Translation Active
          </div>
        </div>
      </div>

      {/* App content */}
      <div className="grid grid-cols-1 md:grid-cols-3 min-h-95">
        {/* Input panel */}
        <div className="md:col-span-1 p-6 border-r border-border flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-primary-light flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 1.5a2.5 2.5 0 012.5 2.5v3a2.5 2.5 0 01-5 0V4A2.5 2.5 0 017 1.5z"
                  stroke="#2563EB"
                  strokeWidth="1.2"
                />
                <path
                  d="M2.5 7A4.5 4.5 0 007 11.5 4.5 4.5 0 0011.5 7M7 11.5v1.5"
                  stroke="#2563EB"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-xs font-semibold text-ink">Speech Input</span>
            <span className="ml-auto flex items-center gap-1 text-xs text-success font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Live
            </span>
          </div>

          {/* Waveform */}
          <div className="flex items-center gap-0.5 h-10" aria-hidden="true">
            {Array.from({ length: 28 }, (_, i) => {
              const h = 8 + Math.sin(i * 0.8 + Date.now() * 0.001) * 12 + Math.random() * 8
              return (
                <div
                  key={i}
                  className="flex-1 rounded-full bg-primary"
                  style={{
                    height: `${Math.max(4, h)}px`,
                    opacity: 0.4 + (i / 28) * 0.6,
                  }}
                />
              )
            })}
          </div>

          {/* Transcription */}
          <div className="flex-1 bg-surface rounded-xl p-4 border border-border">
            <p className="text-xs text-muted font-medium mb-2 uppercase tracking-wider">
              Transcription
            </p>
            <p className="text-sm text-ink leading-relaxed min-h-12">
              {typing}
              {isTyping && (
                <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 align-middle animate-pulse" />
              )}
            </p>
          </div>

          {/* Input modes */}
          <div className="flex gap-2">
            {['Speech', 'Text', 'Video'].map((mode, i) => (
              <button
                key={mode}
                className={`flex-1 text-xs font-medium py-1.5 rounded-lg border transition-colors ${i === 0
                  ? 'bg-primary text-white border-primary'
                  : 'border-border text-muted hover:border-primary hover:text-primary'
                  }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Center: AI processing indicator */}
        <div className="hidden md:flex flex-col items-center justify-center gap-4 p-6 border-r border-border bg-surface/50">
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 2a8 8 0 100 16A8 8 0 0010 2z"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                  className={translating ? 'animate-spin' : ''}
                  style={{ transformOrigin: '10px 10px' }}
                />
                <circle cx="10" cy="10" r="3" fill="#2563EB" />
              </svg>
            </div>
            <div
              className={`text-xs font-semibold transition-all duration-300 ${translating ? 'text-primary' : 'text-muted'
                }`}
            >
              {translating ? 'Translating…' : 'AI Engine'}
            </div>
          </div>

          <div className="w-px flex-1 bg-border max-h-16" />

          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest text-muted font-semibold mb-1">
              Latency
            </div>
            <div
              className="text-lg font-bold text-ink"
              style={{ fontFamily: 'var(--font-family-display)' }}
            >
              &lt;80ms
            </div>
          </div>

          <div className="w-px flex-1 bg-border max-h-16" />

          <div className="text-center">
            <div className="text-[10px] uppercase tracking-widest text-muted font-semibold mb-1">
              Accuracy
            </div>
            <div
              className="text-lg font-bold text-success"
              style={{ fontFamily: 'var(--font-family-display)' }}
            >
              98.4%
            </div>
          </div>
        </div>

        {/* Avatar panel */}
        <div className="md:col-span-1 p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="1" width="12" height="12" rx="3" stroke="#2563EB" strokeWidth="1.2" />
                <circle cx="7" cy="5" r="2" stroke="#2563EB" strokeWidth="1.2" />
                <path
                  d="M3 12c0-2.209 1.791-4 4-4s4 1.791 4 4"
                  stroke="#2563EB"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-xs font-semibold text-ink">3D Avatar Output</span>
            <span className="ml-auto text-xs text-muted font-medium">NSL</span>
          </div>

          {/* Avatar stage */}
          <div className="flex-1 bg-linear-to-b from-slate-50 to-blue-50/30 rounded-xl border border-border flex items-center justify-center min-h-50 relative overflow-hidden">
            {/* Floor shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-24 h-4 rounded-full"
              style={{ background: 'rgba(37,99,235,0.08)', filter: 'blur(6px)' }}
            />

            <svg
              viewBox="0 0 200 230"
              width="160"
              height="184"
              aria-label="3D avatar signing in Nepali Sign Language"
              role="img"
            >
              {/* Left arm */}
              <path
                d={`M 80,148 Q ${pose.lx + 4},${pose.ly - 10} ${pose.lx},${pose.ly}`}
                stroke="#3B82F6"
                strokeWidth="16"
                strokeLinecap="round"
                fill="none"
                style={{ transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              />
              {/* Right arm */}
              <path
                d={`M 120,148 Q ${pose.rx - 4},${pose.ry - 10} ${pose.rx},${pose.ry}`}
                stroke="#3B82F6"
                strokeWidth="16"
                strokeLinecap="round"
                fill="none"
                style={{ transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
              />

              {/* Torso */}
              <rect x="70" y="120" width="60" height="80" rx="18" fill="#2563EB" />

              {/* Neck */}
              <rect x="90" y="104" width="20" height="22" rx="6" fill="#93C5FD" />

              {/* Head */}
              <circle cx="100" cy="82" r="32" fill="#93C5FD" />

              {/* Eyes */}
              <circle cx="89" cy="78" r="4.5" fill="#1E40AF" />
              <circle cx="111" cy="78" r="4.5" fill="#1E40AF" />
              <circle cx="90.5" cy="76.5" r="1.5" fill="white" />
              <circle cx="112.5" cy="76.5" r="1.5" fill="white" />

              {/* Smile */}
              <path
                d="M 88,93 Q 100,102 112,93"
                stroke="#1E40AF"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />

              {/* Left hand */}
              <g
                style={{
                  transform: `translate(${pose.lx}px, ${pose.ly}px) rotate(${pose.lrot}deg)`,
                  transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <ellipse cx="0" cy="0" rx="12" ry="10" fill="#BAE6FD" />
                <line x1="-6" y1="-8" x2="-7" y2="-17" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
                <line x1="-2" y1="-9" x2="-2" y2="-19" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
                <line x1="2" y1="-9" x2="3" y2="-18" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
                <line x1="6" y1="-7" x2="8" y2="-15" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
              </g>

              {/* Right hand */}
              <g
                style={{
                  transform: `translate(${pose.rx}px, ${pose.ry}px) rotate(${pose.rrot}deg)`,
                  transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <ellipse cx="0" cy="0" rx="12" ry="10" fill="#BAE6FD" />
                <line x1="-6" y1="-8" x2="-7" y2="-17" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
                <line x1="-2" y1="-9" x2="-2" y2="-19" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
                <line x1="2" y1="-9" x2="3" y2="-18" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
                <line x1="6" y1="-7" x2="8" y2="-15" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
              </g>

              {/* Legs */}
              <rect x="78" y="195" width="20" height="28" rx="10" fill="#1D4ED8" />
              <rect x="102" y="195" width="20" height="28" rx="10" fill="#1D4ED8" />
            </svg>

            {/* Translation label */}
            {translating && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap">
                Signing…
              </div>
            )}
          </div>

          {/* Language badge */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted">Output language</span>
            <div className="flex gap-1.5">
              {['NSL', 'ISL', 'ASL'].map((lang, i) => (
                <span
                  key={lang}
                  className={`px-2 py-0.5 rounded-md font-semibold ${i === 0
                    ? 'bg-primary text-white'
                    : 'bg-surface text-muted border border-border'
                    }`}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ProductMockup