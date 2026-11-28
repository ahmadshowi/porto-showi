'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

const lines = [
  { prompt: '$', text: 'GET /this-page', delay: 0.6 },
  { prompt: '>', text: 'Error 404: requirement not found in scope', delay: 1.1, tone: 'text-red-400' },
  { prompt: '>', text: 'Suggested fix: return to the homepage', delay: 1.6, tone: 'text-accent' },
]

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-bg grid-bg flex items-center justify-center px-6 overflow-hidden">
      <div className="noise" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] md:w-[560px] h-[320px] md:h-[560px] bg-accent/10 blur-[140px] rounded-full" />

      <div className="relative z-10 w-full max-w-2xl text-center">
        <motion.p
          className="section-label mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Page not found
        </motion.p>

        <motion.h1
          className="display-font font-bold text-[7rem] md:text-[11rem] leading-none text-text select-none"
          initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          4
          <motion.span
            className="inline-block text-accent"
            animate={{ rotate: [0, 0, 180, 180, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', times: [0, 0.4, 0.5, 0.9, 1] }}
          >
            0
          </motion.span>
          4
        </motion.h1>

        <motion.div
          className="mt-10 text-left border border-border bg-surface/80 backdrop-blur"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="ml-3 font-mono text-[10px] text-text-dim">showi@portfolio</span>
          </div>
          <div className="p-5 font-mono text-xs md:text-sm space-y-2">
            {lines.map((l) => (
              <motion.p
                key={l.text}
                className={l.tone ?? 'text-text-dim'}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: l.delay }}
              >
                <span className="text-accent/60 mr-2">{l.prompt}</span>
                {l.text}
              </motion.p>
            ))}
            <motion.span
              className="inline-block w-2 h-4 bg-accent align-middle"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: 2 }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <Link
            href="/"
            className="mt-10 inline-flex items-center gap-2 px-8 py-4 bg-accent text-bg font-mono text-sm font-bold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(232,255,71,0.35)]"
          >
            <ArrowLeft size={16} />
            Back to homepage
          </Link>
        </motion.div>
      </div>
    </main>
  )
}
