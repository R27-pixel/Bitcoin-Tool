import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { validateAddress } from '../../lib/addressValidator.js'
import { Icon } from '../ui/Icon.jsx'
import { CopyButton } from '../ui/CopyButton.jsx'

const SAMPLES = [
  { label: 'Legacy', address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa' },
  { label: 'Native SegWit', address: 'bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq' },
  { label: 'Taproot', address: 'bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr' },
]

export function AddressValidator({ onResult }) {
  const [input, setInput] = useState('')
  const result = useMemo(() => (input.trim() ? validateAddress(input) : null), [input])

  useEffect(() => {
    if (result) onResult?.({ valid: result.valid, type: result.type, address: input })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result])

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-muted">Bitcoin address</label>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="bc1q… · 1… · 3… · bc1p…"
          spellCheck={false}
          className={`numeric h-12 w-full rounded-lg border bg-base px-4 text-sm text-ink outline-none transition-colors focus-visible:border-amber/60 ${
            result === null ? 'border-base-border' : result.valid ? 'border-ok/50' : 'border-err/50'
          }`}
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SAMPLES.map((s) => (
            <button
              key={s.label}
              onClick={() => setInput(s.address)}
              className="rounded-md border border-base-border bg-base-panelhover px-2 py-1 text-[11px] text-ink-muted hover:text-ink"
            >
              Try {s.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.valid ? 'valid' : 'invalid'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className={`rounded-xl border p-4 ${
              result.valid ? 'border-ok/30 bg-ok/5' : 'border-err/30 bg-err/5'
            }`}
          >
            <div className="flex items-center gap-2">
              <Icon name={result.valid ? 'CheckCircle2' : 'AlertCircle'} size={18} className={result.valid ? 'text-ok' : 'text-err'} />
              <span className="font-medium text-ink">{result.valid ? 'Valid address' : 'Invalid address'}</span>
            </div>

            {result.valid ? (
              <>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                  <Detail label="Type" value={result.type} />
                  <Detail label="Format" value={result.format} />
                  <Detail label="Network" value={result.network} />
                  <Detail label="Script" value={result.label} />
                </dl>
                <div className="mt-4 border-t border-ok/20 pt-3 space-y-1.5">
                  <p className="text-[10px] text-ink-faint uppercase font-bold tracking-wide">Decoded Script Payload ({result.format === 'Base58Check' ? 'Hash160' : 'Witness Program'})</p>
                  <div className="flex items-center gap-2 mt-1 rounded-lg bg-base-panel/60 border border-base-border px-3 py-2 font-mono text-xs text-ink-muted">
                    <span className="numeric truncate flex-1 select-all">{result.hash160 || result.program}</span>
                    <CopyButton value={result.hash160 || result.program} label="" className="!py-1 !px-2 bg-base-panel hover:bg-base border-base-border hover:border-amber/40" />
                  </div>
                </div>
              </>
            ) : (
              <p className="mt-2 text-sm text-ink-muted">{result.message ?? 'Could not parse this as a Bitcoin address.'}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-xs text-ink-faint">
        Validated entirely offline using Base58Check (double SHA-256) and Bech32/Bech32m
        checksums — no address is ever sent over the network.
      </p>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div>
      <dt className="text-[11px] text-ink-faint">{label}</dt>
      <dd className="numeric text-ink">{value}</dd>
    </div>
  )
}
