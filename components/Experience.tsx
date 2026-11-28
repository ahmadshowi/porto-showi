'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Folder from '@/components/Folder'
import { RevealUp } from './RevealUp'
import MaskReveal from './MaskReveal'

type Item = {
  title: string
  role?: string
  project?: string
  period: string
  image?: string
  mark?: string // monogram shown when there's no image
  desc: string
  highlights?: string[]
}

const folders: { title: string; unit: string; items: Item[] }[] = [
  {
    title: 'Company',
    unit: 'Roles',
    items: [
      {
        title: 'PT Pusaka Nagara',
        role: 'System Analyst',
        project: 'IBOZ ERP',
        period: 'Jul 2026 — Present',
        mark: 'PN',
        desc: 'System Analyst for IBOZ, the company\'s ERP system, and its integration with client systems. I analyze business processes, design workflows and business rules, write BRD/FRD for the Django team, and map how data moves between IBOZ and client systems (data mapping, sync mechanisms, gap analysis) so every exchange stays accurate.',
        highlights: ['ERP Integration', 'Data Mapping', 'Sync & Gap Analysis', 'BRD / FRD', 'UAT']
      },
      {
        title: 'AirNav Indonesia',
        role: 'Business Analyst',
        project: 'NavEvent',
        period: 'Oct 2025 — Apr 2026',
        image: '/images/airnav.png',
        desc: 'Business Analyst for NavEvent, internal enterprise event reporting application focused on workflow analysis and requirement gathering.',
        highlights: ['Requirement Gathering', 'BRD / FSD', 'Use Case & User Flow', 'UAT']
      },
      {
        title: 'AirNav Indonesia',
        role: 'System Analyst',
        project: 'STREAM',
        period: 'Oct 2025 — Apr 2026',
        image: '/images/airnav.png',
        desc: 'System Analyst for STREAM, translating business needs into system specs, process flow, and feature validation.',
        highlights: ['System Specs', 'Process Flow', 'Feature Validation', 'UAT']
      }
    ]
  },
  {
    title: 'Freelance',
    unit: 'Projects',
    items: [
      {
        title: 'Wedding Invitation Website',
        period: '2026',
        mark: 'WI',
        desc: 'Digital wedding invitation website for sharing the couple\'s details and event information with guests.'
      },
      {
        title: 'UI/UX Design Jentre NET',
        period: '2026',
        mark: 'JN',
        desc: 'UI/UX design for Jentre NET, from user flow to high-fidelity screens.'
      },
      {
        title: 'Cetak Barcode PT KMI',
        period: '2026',
        mark: 'KMI',
        desc: 'Barcode printing application for PT KMI.'
      },
      {
        title: 'Rental Mobil Transbulevard',
        period: 'Apr 2025 — May 2026',
        image: '/images/bulevard.png',
        desc: 'Built a modern car rental website with booking management and admin dashboard.'
      },
      {
        title: 'Sistem Manajemen Bengkel HS Motor',
        period: 'Feb — Mar 2025',
        image: '/images/hsmotor.jpg',
        desc: 'Workshop management system with service scheduling, spare part tracking, and finance reports.'
      },
      {
        title: 'SPK Dana Bansos Cianjur',
        period: 'Jun 2025 — Jul 2026',
        image: '/images/cianjur.png',
        desc: 'Decision support system for social fund distribution with analytics dashboard.'
      },
      {
        title: 'UI/UX Design Kenapa Bandung?',
        period: '2025',
        image: '/images/bandung.png',
        desc: 'Mobile app UI/UX prototype in Figma with tourism-focused visual hierarchy.'
      }
    ]
  }
]

export default function Experience() {
  const [activeFolder, setActiveFolder] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return (
    <section id="experience" className="relative py-24 md:py-32 px-4 md:px-6 overflow-hidden bg-surface/30">
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-accent/10 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <RevealUp>
          <p className="section-label mb-4">02 — Experience</p>
        </RevealUp>

        <MaskReveal
          className="display-font text-4xl md:text-6xl font-bold text-text mb-14 md:mb-16"
          lines={[<>Work <span className="text-accent">History</span></>]}
        />

        {/* Company roles at a glance, so nobody has to open a folder to see them */}
        <RevealUp delay={0.15}>
          <ol className="max-w-3xl mx-auto text-left border-t border-border mb-16 md:mb-20">
            {folders[0].items.map((item) => (
              <li
                key={`${item.title}-${item.role}`}
                className="grid grid-cols-1 md:grid-cols-[150px_1fr_auto] gap-1 md:gap-6 items-baseline border-b border-border py-4 md:py-5"
              >
                <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-accent">
                  {item.period}
                </span>
                <span className="display-font text-lg md:text-xl font-bold text-text">
                  {item.role}
                </span>
                <span className="font-mono text-xs md:text-sm text-text-dim">
                  {item.project ? `${item.title} · ${item.project}` : item.title}
                </span>
                {item.highlights && (
                  <ul className="md:col-start-2 md:col-span-2 flex flex-wrap gap-2 mt-2">
                    {item.highlights.map((tag, ti) => (
                      <motion.li
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-wider text-text-dim border border-border px-2 py-1 hover:border-accent hover:text-accent transition-colors duration-200"
                        initial={{ opacity: 0, y: 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + ti * 0.05 }}
                        viewport={{ once: true }}
                      >
                        {tag}
                      </motion.li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </RevealUp>

        <RevealUp delay={0.2}>
          <p className="section-label">Open a folder for details</p>
        </RevealUp>

        <div className="flex justify-center gap-10 md:gap-24 flex-wrap pt-16 md:pt-24 mb-8">
          {folders.map((folder, i) => (
            <div key={i} className="flex flex-col items-center">
              <Folder
                size={isMobile ? 1.15 : 1.5}
                color="#e8ff47"
                isOpen={activeFolder === i}
                onClick={() => setActiveFolder(activeFolder === i ? null : i)}
                items={[
                  <span key="1">{folder.title}</span>,
                  <span key="2">{folder.items.length} {folder.unit}</span>,
                  <span key="3">Open</span>
                ]}
              />

              <p className="mt-4 text-[10px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.35em] text-text-dim">
                {folder.title}
              </p>
            </div>
          ))}
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent mb-8 md:mb-12" />

        <AnimatePresence mode="wait">
          {activeFolder !== null && (
            <motion.div
              key={activeFolder}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="max-w-5xl mx-auto border border-white/10 bg-white/5 backdrop-blur-xl rounded-3xl p-4 md:p-8 shadow-[0_0_40px_rgba(232,255,71,0.08)]"
            >
              <h3 className="text-lg md:text-2xl font-bold text-accent mb-6 md:mb-8 text-left">
                {folders[activeFolder].title} Directory
              </h3>

              <div data-lenis-prevent className="max-h-[420px] overflow-y-auto space-y-4 md:space-y-5 pr-1 md:pr-2">
                {folders[activeFolder].items.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col md:flex-row gap-4 md:gap-5 border border-white/10 bg-black/20 hover:bg-white/5 rounded-2xl p-4 transition-all duration-300 md:hover:translate-x-2"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full md:w-28 h-40 md:h-28 shrink-0 object-cover rounded-xl border border-white/10"
                      />
                    ) : (
                      <div className="w-full md:w-28 h-40 md:h-28 shrink-0 rounded-xl border border-accent/30 bg-accent/5 flex items-center justify-center display-font text-3xl font-bold text-accent">
                        {item.mark}
                      </div>
                    )}

                    <div className="text-left">
                      <h4 className="font-bold text-base md:text-lg text-text">
                        {item.title}
                      </h4>
                      <p className="text-[10px] md:text-xs uppercase tracking-widest text-accent mt-1">
                        {item.role ? `${item.role} · ${item.period}` : item.period}
                      </p>
                      <p className="text-xs md:text-sm text-text-dim mt-2 md:mt-3 leading-relaxed">
                        {item.desc}
                      </p>
                      {item.highlights && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {item.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] text-accent bg-accent/10 border border-accent/20 rounded-full px-2.5 py-0.5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}