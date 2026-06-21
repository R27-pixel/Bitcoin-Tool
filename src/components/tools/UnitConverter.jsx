import { useEffect, useMemo, useState } from 'react'
import { UNITS, convertAll } from '../../lib/bitcoinUnits.js'
import { formatNumber } from '../../lib/formatters.js'
import { CopyButton } from '../ui/CopyButton.jsx'

export function UnitConverter({ onResult }) {
  const [amount, setAmount] = useState('1')
  const [unit, setUnit] = useState('BTC')

  const { values } = useMemo(() => convertAll(amount, unit), [amount, unit])
  const invalid = amount !== '' && Number.isNaN(Number(amount))

  useEffect(() => {
    onResult?.({ btc: values.BTC, sats: values.sats, unit, amount })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values.BTC, values.sats, unit, amount])

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-muted">Amount</label>
        <div className="flex gap-2">
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
            inputMode="decimal"
            placeholder="0"
            className={`numeric h-11 flex-1 rounded-lg border bg-base px-3.5 text-base text-ink outline-none transition-colors focus-visible:border-amber/60 ${
              invalid ? 'border-err' : 'border-base-border'
            }`}
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="h-11 rounded-lg border border-base-border bg-base px-3 text-sm text-ink outline-none focus-visible:border-amber/60"
          >
            {Object.keys(UNITS).map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
        {invalid && <p className="mt-1.5 text-xs text-err">Enter a valid number.</p>}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {Object.keys(UNITS).map((u) => (
          <div
            key={u}
            className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
              u === unit ? 'border-amber/40 bg-amber/5' : 'border-base-border bg-base'
            }`}
          >
            <div>
              <p className="text-xs text-ink-faint">{u}</p>
              <p className="numeric text-base text-ink">{formatNumber(values[u], UNITS[u].precision)}</p>
            </div>
            <CopyButton value={String(values[u])} label="" copyKey={`conv-${u}`} />
          </div>
        ))}
      </div>

      <p className="text-xs text-ink-faint">1 BTC = 100,000,000 sats · 1 mBTC = 100,000 sats · 1 bit = 100 sats</p>
    </div>
  )
}
