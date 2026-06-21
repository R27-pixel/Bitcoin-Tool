import { useEffect, useMemo, useState } from 'react'
import { calculateFee } from '../../lib/feeCalculations.js'
import { formatNumber, formatBTC } from '../../lib/formatters.js'
import { CopyButton } from '../ui/CopyButton.jsx'
import { useLiveData } from '../../context/LiveDataContext.jsx'

export function FeeCalculator({ onResult }) {
  const { fees, isLive } = useLiveData()
  const [vbytes, setVbytes] = useState('140')
  const [rate, setRate] = useState(String(fees.medium))

  useEffect(() => {
    if (isLive) {
      setRate(String(fees.medium))
    }
  }, [isLive, fees.medium])

  const { totalSats, totalBTC } = useMemo(() => calculateFee(vbytes, rate), [vbytes, rate])
  const rateNum = Number(rate) || 0
  const maxRef = Math.max(fees.high * 1.5, 60)
  const gaugePercent = Math.min(100, (rateNum / maxRef) * 100)

  useEffect(() => {
    onResult?.({ totalSats, totalBTC, vbytes, rate })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalSats, totalBTC])

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Transaction size" suffix="vBytes" value={vbytes} onChange={setVbytes} />
        <Field label="Fee rate" suffix="sat/vB" value={rate} onChange={setRate} />
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-medium text-ink-muted">Mempool Fee Recommendations {isLive ? '• Live' : '• Offline'}</label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRate(String(fees.low))}
            className={`flex-1 rounded-lg border p-2.5 text-center transition-all outline-none ${
              rate === String(fees.low) ? 'border-teal bg-teal/5' : 'border-base-border bg-base hover:border-teal/30'
            }`}
          >
            <p className="text-[10px] text-ink-muted uppercase font-semibold">Low</p>
            <p className="numeric text-sm font-bold text-teal mt-0.5">{fees.low} <span className="text-[10px] font-normal text-ink-faint">sat/vB</span></p>
          </button>
          <button
            type="button"
            onClick={() => setRate(String(fees.medium))}
            className={`flex-1 rounded-lg border p-2.5 text-center transition-all outline-none ${
              rate === String(fees.medium) ? 'border-amber bg-amber/5' : 'border-base-border bg-base hover:border-amber/30'
            }`}
          >
            <p className="text-[10px] text-ink-muted uppercase font-semibold">Medium</p>
            <p className="numeric text-sm font-bold text-amber mt-0.5">{fees.medium} <span className="text-[10px] font-normal text-ink-faint">sat/vB</span></p>
          </button>
          <button
            type="button"
            onClick={() => setRate(String(fees.high))}
            className={`flex-1 rounded-lg border p-2.5 text-center transition-all outline-none ${
              rate === String(fees.high) ? 'border-err bg-err/5' : 'border-base-border bg-base hover:border-err/30'
            }`}
          >
            <p className="text-[10px] text-ink-muted uppercase font-semibold">High</p>
            <p className="numeric text-sm font-bold text-err mt-0.5">{fees.high} <span className="text-[10px] font-normal text-ink-faint">sat/vB</span></p>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-base-border bg-base p-4">
        <div className="mb-2 flex items-end justify-between">
          <span className="text-xs text-ink-muted">Fee rate position in range</span>
          <span className="numeric text-xs text-ink-faint">{formatNumber(rateNum, 1)} sat/vB</span>
        </div>
        <div className="relative h-2 overflow-hidden rounded-full bg-base-panelhover">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal via-amber to-err transition-all duration-300"
            style={{ width: `${gaugePercent}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-ink-faint">
          <span>{fees.low} sat/vB</span>
          <span>{fees.medium} sat/vB</span>
          <span>{fees.high} sat/vB</span>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <Result label="Total fee" value={`${formatNumber(totalSats, 0)} sats`} copyValue={String(totalSats)} />
        <Result label="Total fee" value={`${formatBTC(totalBTC)} BTC`} copyValue={String(totalBTC)} />
      </div>
    </div>
  )
}

function Field({ label, suffix, value, onChange }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-ink-muted">{label}</label>
      <div className="flex items-center rounded-lg border border-base-border bg-base pr-3 focus-within:border-amber/60">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
          inputMode="decimal"
          className="numeric h-11 flex-1 rounded-lg bg-transparent px-3.5 text-base text-ink outline-none"
        />
        <span className="text-xs text-ink-faint">{suffix}</span>
      </div>
    </div>
  )
}

function Result({ label, value, copyValue }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-amber/30 bg-amber/5 px-4 py-3">
      <div>
        <p className="text-xs text-ink-faint">{label}</p>
        <p className="numeric text-lg text-ink">{value}</p>
      </div>
      <CopyButton value={copyValue} label="" />
    </div>
  )
}
