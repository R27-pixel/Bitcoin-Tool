import { useEffect, useState } from 'react'
import { Icon } from '../ui/Icon.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { useLiveData } from '../../context/LiveDataContext.jsx'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#tools', label: 'Tools' },
  { href: '#knowledge', label: 'Knowledge Hub' },
]

export function Navbar({ onOpenPalette }) {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const { price, blockHeight, hashrate, fees, isLive } = useLiveData()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-base-border bg-base/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      {/* Live Bitcoin Ticker Status Ribbon */}
      <div className="bg-base-panel border-b border-base-border px-5 py-2 text-[10px] sm:text-[11px] font-medium text-ink-muted">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1">
              <span className="text-ink-faint font-normal">BTC:</span>
              <span className="numeric text-amber font-bold">${price.toLocaleString()}</span>
            </div>
            <span className="h-3 w-px bg-base-border" />
            <div className="flex items-center gap-1">
              <span className="text-ink-faint font-normal">Height:</span>
              <span className="numeric text-ink font-semibold">{blockHeight.toLocaleString()}</span>
            </div>
            <span className="h-3 w-px bg-base-border hidden sm:inline" />
            <div className="flex items-center gap-1 hidden sm:flex">
              <span className="text-ink-faint font-normal">Fee:</span>
              <span className="numeric text-teal font-semibold">{fees.medium} sat/vB</span>
            </div>
            <span className="h-3 w-px bg-base-border hidden md:inline" />
            <div className="flex items-center gap-1 hidden md:flex">
              <span className="text-ink-faint font-normal">Hashrate:</span>
              <span className="numeric text-ink font-semibold">{hashrate} EH/s</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className={`h-1.5 w-1.5 rounded-full ${isLive ? 'bg-ok animate-pulse' : 'bg-err'}`} />
            <span className="text-ink-faint font-mono text-[9px] uppercase tracking-wider">{isLive ? 'Synced' : 'Offline'}</span>
          </div>
        </div>
      </div>

      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber text-base font-display font-bold text-base-panel">₿</span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink">Bitcoin Toolbox</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-base-border bg-base-panel px-3 py-1.5 text-xs text-ink-muted transition-colors hover:border-amber/40 hover:text-ink sm:flex font-medium"
          >
            Built for Digital Heroes
          </a>

          <button
            onClick={onOpenPalette}
            aria-label="Search tools"
            className="grid h-9 w-9 place-items-center rounded-lg border border-base-border bg-base-panel text-ink-muted transition-colors hover:text-ink sm:hidden"
          >
            <Icon name="Search" size={15} />
          </button>

          <button
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-lg border border-base-border bg-base-panel px-3 py-1.5 text-xs text-ink-muted transition-colors hover:border-amber/40 hover:text-ink sm:flex"
          >
            <Icon name="Search" size={13} />
            Search
            <kbd className="ml-1 rounded border border-base-border bg-base-panelhover px-1.5 py-0.5 font-mono text-[10px]">Ctrl+K</kbd>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="grid h-9 w-9 place-items-center rounded-lg border border-base-border bg-base-panel text-ink-muted transition-colors hover:text-ink"
          >
            <Icon name={theme === 'dark' ? 'Sun' : 'Moon'} size={16} />
          </button>
        </div>
      </nav>
    </header>
  )
}
