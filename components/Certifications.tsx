'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { animate, motion, useInView } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, GraduationCap, MapPin } from 'lucide-react'
import { RevealUp } from './RevealUp'
import MaskReveal from './MaskReveal'

const education = {
  school: 'Universitas Pamulang',
  degree: 'Bachelor of Informatics Engineering',
  location: 'Tangerang Selatan',
  start: 'Aug 2021',
  end: 'Jul 2025',
  gpa: 3.6,
  gpaMax: 4,
}

type Cert = {
  name: string
  issuer: string
  date?: string
  validity?: string // shown as "Valid <validity>"
  link?: string // URL to the certificate; adds a "View credential" link when set
  logo: string
  color: string
}

const certifications: Cert[] = [
  {
    name: 'Asisten Pengembang Web',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    date: '2026',
    validity: 'Jun 2026 — Jun 2029',
    link: 'https://drive.google.com/file/d/195WOfpFwbCJ2sffladTiwd5OHBy7yb0x/view?usp=sharing',
    logo: '/images/LogoBNSP.png',
    color: '29, 78, 216',
  },
  {
    name: 'Pemrograman',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    date: '2025',
    validity: 'Jul 2025 — Jul 2028',
    link: 'https://drive.google.com/file/d/1O_h1ha6LxHMew1rml4fXKJZyq1SvPovC/view?usp=sharing',
    logo: '/images/LogoBNSP.png',
    color: '29, 78, 216',
  },
  {
    name: 'MagangHub',
    issuer: 'Kementerian Ketenagakerjaan RI',
    date: '2026',
    link: 'https://drive.google.com/file/d/1xPPi4KxjdU097lXGwd4SduFDrF-HhjNo/view?usp=sharing',
    logo: '/images/maganghub.png',
    color: '22, 163, 74',
  },
]

// Moves the hover glow to follow the cursor inside the card
function trackPointer(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
}

// Ring that fills up to the GPA and counts the number up when scrolled into view
function GpaRing({ value, max }: { value: number; max: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [shown, setShown] = useState(0)
  const radius = 52
  const circumference = 2 * Math.PI * radius

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setShown,
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <div ref={ref} className="relative w-36 h-36 md:w-40 md:h-40 shrink-0">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#1a1a1a" strokeWidth="6" />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#e8ff47"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: circumference * (1 - value / max) } : undefined}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: 'drop-shadow(0 0 6px rgba(232,255,71,0.45))' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="display-font text-4xl md:text-5xl font-bold text-text tabular-nums">
          {shown.toFixed(2)}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-dim mt-1">
          GPA / {max.toFixed(2)}
        </span>
      </div>
    </div>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <RevealUp>
          <p className="section-label mb-4">05 — Education &amp; Certifications</p>
        </RevealUp>

        <MaskReveal
          className="display-font text-5xl md:text-6xl font-bold text-text mb-16"
          lines={[<>Education <span className="text-accent">&amp;</span> Credentials</>]}
        />

        {/* Education */}
        <motion.div
          onMouseMove={trackPointer}
          className="group relative border border-border bg-surface overflow-hidden mb-8 hover:border-accent/30 transition-colors duration-300"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{ background: 'radial-gradient(500px circle at var(--x, 50%) var(--y, 50%), rgba(232,255,71,0.07), transparent 60%)' }}
          />
          <div className="absolute left-0 top-0 h-full w-px bg-accent" />
          <GraduationCap
            className="absolute -right-6 -bottom-8 text-accent/[0.04] pointer-events-none"
            size={240}
            strokeWidth={1}
          />

          <div className="relative z-10 p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
            <GpaRing value={education.gpa} max={education.gpaMax} />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-bg bg-accent px-2.5 py-1">
                  <GraduationCap size={12} /> Education
                </span>
                <span className="font-mono text-xs text-text-dim">
                  {education.start} — {education.end}
                </span>
              </div>

              <h3 className="display-font text-3xl md:text-4xl font-bold text-text mb-2">
                {education.school}
              </h3>
              <p className="font-mono text-sm text-text mb-1">{education.degree}</p>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-text-dim">
                <MapPin size={12} /> {education.location}
              </p>

              {/* Study timeline */}
              <div className="mt-7 max-w-md">
                <div className="relative h-px bg-border">
                  <motion.div
                    className="absolute left-0 top-0 h-px bg-accent origin-left w-full"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                  />
                  {[0, 25, 50, 75, 100].map((pos, i) => (
                    <motion.span
                      key={pos}
                      className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full ${i === 4 ? 'w-2.5 h-2.5 bg-accent shadow-[0_0_10px_rgba(232,255,71,0.7)]' : 'w-1.5 h-1.5 bg-accent/70'}`}
                      style={{ left: `${pos}%` }}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.28 }}
                      viewport={{ once: true }}
                    />
                  ))}
                </div>
                <div className="flex justify-between font-mono text-[10px] text-text-dim mt-3">
                  <span>2021</span>
                  <span>2022</span>
                  <span>2023</span>
                  <span>2024</span>
                  <span className="text-accent">2025 · Graduated</span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              onMouseMove={trackPointer}
              className="group relative border border-border bg-surface p-8 md:p-9 overflow-hidden hover:border-white/20 transition-colors duration-300 flex flex-col cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              viewport={{ once: true }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), rgba(${cert.color},0.18), transparent 60%)`,
                }}
              />
              <div
                className="absolute left-0 top-0 h-full w-px"
                style={{ background: `rgb(${cert.color})` }}
              />
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${cert.name} certificate`}
                  className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent"
                />
              )}

              <div className="relative z-10 flex items-start justify-between mb-10">
                <Image
                  src={cert.logo}
                  alt={cert.issuer}
                  width={74}
                  height={74}
                  className="object-contain"
                />
                <span className="font-mono text-xs text-text-dim">{cert.date}</span>
              </div>

              <div className="relative z-10 flex-1">
                <h3 className="display-font text-2xl md:text-3xl font-bold text-text mb-3">
                  {cert.name}
                </h3>
                <p className="font-mono text-sm text-text-dim">
                  {cert.issuer}
                </p>
              </div>

              {(cert.validity || cert.link) && (
                <div className="relative z-10 mt-8 pt-5 border-t border-border flex flex-wrap items-center justify-between gap-3">
                  {cert.validity && (
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-1 border"
                      style={{ color: `rgb(${cert.color})`, borderColor: `rgba(${cert.color},0.4)`, background: `rgba(${cert.color},0.08)` }}
                    >
                      <BadgeCheck size={12} /> Valid {cert.validity}
                    </span>
                  )}
                  {cert.link && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-text-dim group-hover:text-accent transition-colors">
                      View credential
                      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
