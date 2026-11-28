'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp, Award, Briefcase, Check, Copy, CornerDownLeft, Download, FolderOpen,
  Mail, Search, User, Wrench, type LucideIcon,
} from 'lucide-react'
import { SiGithub, SiInstagram } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { scrollToTarget, useScrollLock } from './SmoothScroll'

export const OPEN_PALETTE_EVENT = 'open-command-palette'

type Command = {
  id: string
  group: 'Navigate' | 'Actions' | 'Links'
  label: string
  hint?: string
  keywords?: string
  icon: LucideIcon | React.ComponentType<{ size?: number }>
  run: () => void | 'keep-open'
}

const EMAIL = 'ahmadshowi15@gmail.com'

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  useScrollLock(open)

  const go = (target: string | number) => () => {
    requestAnimationFrame(() => scrollToTarget(target))
  }
  const openUrl = (url: string) => () => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const commands = useMemo<Command[]>(() => [
    { id: 'top', group: 'Navigate', label: 'Back to top', icon: ArrowUp, keywords: 'home hero start', run: go(0) },
    { id: 'about', group: 'Navigate', label: 'About', icon: User, keywords: 'profile bio', run: go('#about') },
    { id: 'experience', group: 'Navigate', label: 'Experience', icon: Briefcase, keywords: 'work history job career', run: go('#experience') },
    { id: 'skills', group: 'Navigate', label: 'Skills', icon: Wrench, keywords: 'tools tech stack', run: go('#skills') },
    { id: 'projects', group: 'Navigate', label: 'Projects', icon: FolderOpen, keywords: 'portfolio work case', run: go('#projects') },
    { id: 'education', group: 'Navigate', label: 'Education & Certifications', icon: Award, keywords: 'certs bnsp university degree gpa', run: go('#certifications') },
    { id: 'contact', group: 'Navigate', label: 'Contact', icon: Mail, keywords: 'hire message reach', run: go('#contact') },
    {
      id: 'copy-email', group: 'Actions', label: copied ? 'Email copied!' : 'Copy email address', hint: EMAIL,
      icon: copied ? Check : Copy, keywords: 'mail clipboard',
      run: () => {
        navigator.clipboard?.writeText(EMAIL).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        })
        return 'keep-open'
      },
    },
    {
      id: 'cv', group: 'Actions', label: 'Download CV', hint: 'PDF', icon: Download, keywords: 'resume curriculum vitae',
      run: () => {
        const a = document.createElement('a')
        a.href = '/images/CV-ahmadshowi.pdf'
        a.download = ''
        a.click()
      },
    },
    { id: 'linkedin', group: 'Links', label: 'LinkedIn', hint: 'linkedin.com/in/ahmadshowi', icon: FaLinkedin, run: openUrl('https://www.linkedin.com/in/ahmadshowi') },
    { id: 'github', group: 'Links', label: 'GitHub', hint: 'github.com/ahmadshowi', icon: SiGithub, run: openUrl('https://github.com/ahmadshowi') },
    { id: 'instagram', group: 'Links', label: 'Instagram', hint: '@ahmadshowisf', icon: SiInstagram, run: openUrl('https://www.instagram.com/ahmadshowisf/') },
  ], [copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) =>
      `${c.label} ${c.hint ?? ''} ${c.keywords ?? ''} ${c.group}`.toLowerCase().includes(q),
    )
  }, [commands, query])

  const close = useCallback(() => setOpen(false), [])

  // Global shortcut + the navbar button
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => setActive(0), [query])

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const runCommand = (cmd: Command) => {
    const result = cmd.run()
    if (result !== 'keep-open') close()
  }

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (filtered.length ? (i + 1) % filtered.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const cmd = filtered[active]
      if (cmd) runCommand(cmd)
    } else if (e.key === 'Escape') {
      close()
    }
  }

  let lastGroup = ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={close} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative w-full max-w-xl border border-border bg-surface/95 backdrop-blur-xl shadow-[0_0_60px_rgba(232,255,71,0.08)] overflow-hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

            <div className="flex items-center gap-3 px-5 border-b border-border">
              <Search size={16} className="text-accent shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="flex-1 bg-transparent py-4 font-mono text-sm text-text placeholder:text-muted outline-none"
                aria-controls="palette-list"
                aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
              />
              <kbd className="font-mono text-[10px] text-text-dim border border-border px-1.5 py-0.5">ESC</kbd>
            </div>

            <ul
              id="palette-list"
              ref={listRef}
              role="listbox"
              data-lenis-prevent
              className="max-h-[50vh] overflow-y-auto py-2"
            >
              {filtered.length === 0 && (
                <li className="px-5 py-8 text-center font-mono text-xs text-text-dim">
                  No results for “{query}”
                </li>
              )}
              {filtered.map((cmd, i) => {
                const showGroup = cmd.group !== lastGroup
                lastGroup = cmd.group
                const Icon = cmd.icon
                const isActive = i === active
                return (
                  <li key={cmd.id} role="presentation">
                    {showGroup && (
                      <p className="px-5 pt-3 pb-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                        {cmd.group}
                      </p>
                    )}
                    <button
                      id={`cmd-${cmd.id}`}
                      role="option"
                      aria-selected={isActive}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => runCommand(cmd)}
                      className={`relative w-full flex items-center gap-3 px-5 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-accent/10 text-accent' : 'text-text-dim'
                      }`}
                    >
                      {isActive && (
                        <motion.span layoutId="palette-active" className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent" />
                      )}
                      <Icon size={15} />
                      <span className={`font-mono text-sm ${isActive ? 'text-text' : ''}`}>{cmd.label}</span>
                      {cmd.hint && (
                        <span className="ml-auto font-mono text-[10px] text-muted truncate">{cmd.hint}</span>
                      )}
                      {isActive && !cmd.hint && <CornerDownLeft size={12} className="ml-auto text-accent/70" />}
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-4 px-5 py-2.5 border-t border-border font-mono text-[10px] text-muted">
              <span><kbd className="text-text-dim">↑↓</kbd> navigate</span>
              <span><kbd className="text-text-dim">↵</kbd> select</span>
              <span className="ml-auto"><kbd className="text-text-dim">⌘K</kbd> toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
