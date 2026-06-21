import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from './Icon.jsx'
import { TOOLS, KNOWLEDGE_SECTIONS } from '../../lib/toolsRegistry.js'
import { useKeyboardShortcut } from '../../hooks/useKeyboardShortcut.js'

const ALL_ENTRIES = [
  ...TOOLS.map((t) => ({ ...t, group: 'Tools', target: `tool:${t.id}` })),
  ...KNOWLEDGE_SECTIONS.map((k) => ({ ...k, group: 'Knowledge Hub', target: `knowledge:${k.id}` })),
]

export function CommandPalette({ open, onClose, onNavigate }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return ALL_ENTRIES
    return ALL_ENTRIES.filter((e) =>
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.keywords?.some((k) => k.includes(q))
    )
  }, [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      setTimeout(() => inputRef.current?.focus(), 10)
    }
  }, [open])

  useEffect(() => setActiveIndex(0), [query])

  useKeyboardShortcut('escape', () => open && onClose(), [open])

  function handleKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault()
      select(results[activeIndex])
    }
  }

  function select(entry) {
    onNavigate(entry.target)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-base-border bg-base-panel shadow-panel"
          >
            <div className="flex items-center gap-3 border-b border-base-border px-4 py-3">
              <Icon name="Search" size={17} className="text-ink-faint" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search tools, address types, fee market…"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none"
              />
              <kbd className="rounded border border-base-border px-1.5 py-0.5 text-[10px] text-ink-faint">esc</kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-ink-muted">No matches. Try a different word.</p>
              )}
              {results.map((entry, i) => (
                <button
                  key={entry.target}
                  onClick={() => select(entry)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                    i === activeIndex ? 'bg-amber/10' : 'hover:bg-base-panelhover'
                  }`}
                >
                  <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-md ${i === activeIndex ? 'bg-amber/20 text-amber' : 'bg-base-panelhover text-ink-muted'}`}>
                    <Icon name={entry.icon} size={15} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{entry.title}</p>
                    <p className="truncate text-xs text-ink-muted">{entry.description}</p>
                  </div>
                  <span className="shrink-0 text-[10px] uppercase tracking-wide text-ink-faint">{entry.group}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
