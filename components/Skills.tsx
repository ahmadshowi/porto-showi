'use client'
import { motion } from 'framer-motion'
import { RevealUp } from './RevealUp'
import MaskReveal from './MaskReveal'
import { Briefcase, ClipboardCheck, Code2, FileText, Network, Wrench, type LucideIcon } from 'lucide-react'

const skillGroups: { category: string; icon: LucideIcon; skills: string[] }[] = [
  {
    category: 'Business Analysis',
    icon: Briefcase,
    skills: [
      'Requirements Gathering',
      'Business Process Mapping',
      'Stakeholder Management',
      'Gap Analysis',
    ],
  },
  {
    category: 'System Analysis',
    icon: Network,
    skills: [
      'Workflow & Business Rules',
      'Data Mapping & Integration',
      'Database Design',
      'SQL',
    ],
  },
  {
    category: 'Documentation',
    icon: FileText,
    skills: [
      'BRD / FRD / FSD',
      'Flowchart & UML',
      'Use Case & User Flow',
      'Wireframe & Mockup',
    ],
  },
  {
    category: 'Testing & QA',
    icon: ClipboardCheck,
    skills: [
      'Test Case Design',
      'UAT Scenarios',
      'Functional Testing',
      'Data Validation & Reconciliation',
    ],
  },
  {
    category: 'Tools',
    icon: Wrench,
    skills: ['Jira', 'Figma', 'draw.io', 'Git / GitHub'],
  },
  {
    category: 'Development',
    icon: Code2,
    skills: ['React / Next.js', 'PHP / Laravel', 'REST API Design', 'Tailwind CSS'],
  },
]

// Moves the hover glow to follow the cursor inside the card
function trackPointer(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
}

const techStack = ['Django', 'TypeScript', 'Node.js', 'PostgreSQL', 'MySQL', 'MongoDB', 'Confluence', 'Notion', 'Postman']

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <RevealUp>
          <p className="section-label mb-4">03 — Skills</p>
        </RevealUp>
        <MaskReveal
          className="display-font text-5xl md:text-6xl font-bold text-text mb-16"
          lines={[<>Skills &amp; <span className="text-accent">Tools</span></>]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20">
          {skillGroups.map((group, gi) => {
            const Icon = group.icon
            return (
              <RevealUp key={group.category} delay={(gi % 3) * 0.1}>
                <div
                  onMouseMove={trackPointer}
                  className="relative overflow-hidden border border-border bg-surface/50 p-6 md:p-7 h-full hover:border-accent/40 transition-colors duration-300 group"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ background: 'radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(232,255,71,0.08), transparent 60%)' }}
                  />
                  <div className="relative z-10 flex items-start justify-between mb-5">
                    <div className="w-10 h-10 flex items-center justify-center border border-border text-text-dim group-hover:border-accent/50 group-hover:text-accent group-hover:bg-accent/5 transition-all duration-300">
                      <Icon size={18} strokeWidth={1.75} />
                    </div>
                    <p className="font-mono text-[10px] text-accent/70">
                      {String(gi + 1).padStart(2, '0')}
                    </p>
                  </div>
                  <h3 className="relative z-10 font-display text-lg font-bold text-text group-hover:text-accent transition-colors mb-5">
                    {group.category}
                  </h3>
                  <ul className="relative z-10 flex flex-col gap-3">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="font-mono text-xs text-text-dim group-hover:text-text transition-all duration-300 border-l border-border group-hover:border-accent/50 pl-3"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealUp>
            )
          })}
        </div>

        <RevealUp delay={0.2}>
          <div className="border-t border-border pt-12">
            <p className="section-label mb-6">Also familiar with</p>
            <div className="flex flex-wrap gap-3">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  className="font-mono text-xs text-text-dim border border-border px-3 py-2 hover:border-accent hover:text-accent cursor-default transition-colors duration-200"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  viewport={{ once: true }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </RevealUp>
      </div>
    </section>
  )
}
