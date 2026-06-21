import { useState } from 'react'
import { motion } from 'framer-motion'
import { convertAll, UNITS } from '../../lib/bitcoinUnits.js'
import { formatNumber } from '../../lib/formatters.js'
import { Icon } from '../ui/Icon.jsx'

const DENOMINATIONS = [
  { key: 'BTC', label: 'BTC' },
  { key: 'mBTC', label: 'mBTC' },
  { key: 'bits', label: 'bits' },
  { key: 'sats', label: 'sats' },
]

export function Hero() {
  const [amount, setAmount] = useState('1')
  const { values } = convertAll(amount === '' ? 0 : amount, 'BTC')

  return (
    <section id="home" className="relative overflow-hidden px-5 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-base-border bg-base-panel px-3 py-1 text-xs text-ink-muted">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-ok" />
            Fully client-side · no servers, no tracking
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            Bitcoin Toolbox
          </h1>
          <p className="mt-5 max-w-md text-balance text-base text-ink-muted sm:text-lg">
            Everything a Bitcoin user, miner, and developer needs in one place — unit math,
            fee estimation, address validation, and mining economics, computed exactly and
            instantly in your browser.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#tools"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-amber px-6 text-sm font-semibold text-base shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Explore Tools
              <Icon name="ArrowRight" size={16} />
            </a>
            <a
              href="#knowledge"
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-base-border px-6 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              Knowledge Hub
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-base-border bg-base-panel p-5 shadow-panel glass sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-ink-faint">Live denomination ladder</span>
            <Icon name="ArrowLeftRight" size={14} className="text-ink-faint" />
          </div>

          <label className="block text-xs text-ink-muted">Amount in BTC</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
            inputMode="decimal"
            className="numeric mt-1.5 w-full rounded-lg border border-base-border bg-base px-3 py-2.5 text-lg text-amber outline-none focus-visible:border-amber/60"
          />

          <div className="mt-4 space-y-1.5">
            {DENOMINATIONS.map((d, i) => (
              <div
                key={d.key}
                className="flex items-center justify-between rounded-lg border border-base-border/70 bg-base px-3.5 py-2.5"
                style={{ marginLeft: i * 10 }}
              >
                <span className="text-xs text-ink-faint">{d.label}</span>
                <span className="numeric text-sm text-ink">{formatNumber(values[d.key], UNITS[d.key].precision)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
