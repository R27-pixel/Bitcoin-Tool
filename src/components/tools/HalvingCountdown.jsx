import { useEffect, useMemo, useState } from 'react'
import { calculateHalvingCountdown } from '../../lib/halvingCalculator.js'
import { formatInt } from '../../lib/formatters.js'
import { useLiveData } from '../../context/LiveDataContext.jsx'

export function HalvingCountdown({ onResult }) {
  const { blockHeight } = useLiveData()
  const [height, setHeight] = useState(String(blockHeight))

  useEffect(() => {
    if (blockHeight) {
      setHeight(String(blockHeight))
    }
  }, [blockHeight])

  const result = useMemo(() => calculateHalvingCountdown(height), [height])

  useEffect(() => {
    onResult?.({ currentReward: result.currentReward, blocksRemaining: result.blocksRemaining, estimatedDate: result.estimatedDate.toISOString() })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.blocksRemaining])

  const radius = 54
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - result.progressPercent / 100)

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-ink-muted">Current block height (editable estimate)</label>
        <input
          value={height}
          onChange={(e) => setHeight(e.target.value.replace(/[^0-9]/g, ''))}
          inputMode="numeric"
          className="numeric h-11 w-full rounded-lg border border-base-border bg-base px-3.5 text-base text-ink outline-none focus-visible:border-amber/60"
        />
        <p className="mt-1.5 text-[11px] text-ink-faint">Live height sync active via mempool.space. You can edit this field to forecast custom timelines.</p>
      </div>

      <div className="flex flex-col items-center gap-5 rounded-xl border border-base-border bg-base p-6 sm:flex-row sm:justify-around">
        <div className="relative grid h-32 w-32 place-items-center">
          <svg viewBox="0 0 128 128" className="h-32 w-32 -rotate-90">
            <circle cx="64" cy="64" r={radius} fill="none" stroke="#232730" strokeWidth="10" />
            <circle
              cx="64" cy="64" r={radius} fill="none" stroke="#F2A33C" strokeWidth="10"
              strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute text-center">
            <p className="numeric text-xl font-semibold text-ink">{result.progressPercent.toFixed(1)}%</p>
            <p className="text-[10px] text-ink-faint">to halving</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm sm:grid-cols-1">
          <Detail label="Current reward" value={`${result.currentReward} BTC`} />
          <Detail label="Next reward" value={`${result.nextReward} BTC`} />
          <Detail label="Blocks remaining" value={formatInt(result.blocksRemaining)} />
          <Detail label="Estimated date" value={result.estimatedDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} />
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-[11px] text-ink-faint">{label}</p>
      <p className="numeric text-ink">{value}</p>
    </div>
  )
}
