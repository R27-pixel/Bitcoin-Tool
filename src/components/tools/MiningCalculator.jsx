import { useEffect, useMemo, useState } from 'react'
import { calculateMiningProfitability, HASHRATE_UNITS, DEFAULT_MINING_ASSUMPTIONS } from '../../lib/miningCalculator.js'
import { formatUSD, formatBTC } from '../../lib/formatters.js'
import { Icon } from '../ui/Icon.jsx'
import { useLiveData } from '../../context/LiveDataContext.jsx'

export function MiningCalculator({ onResult }) {
  const { hashrate: liveHashrate, price: livePrice } = useLiveData()
  const [hashrate, setHashrate] = useState('110')
  const [hashrateUnit, setHashrateUnit] = useState('TH/s')
  const [powerWatts, setPowerWatts] = useState('3250')
  const [electricityCost, setElectricityCost] = useState('0.08')
  const [poolFee, setPoolFee] = useState('1')
  const [showAssumptions, setShowAssumptions] = useState(false)
  
  const [assumptions, setAssumptions] = useState(() => ({
    ...DEFAULT_MINING_ASSUMPTIONS,
    networkHashrateEHs: liveHashrate,
    btcPriceUSD: livePrice,
  }))

  useEffect(() => {
    if (liveHashrate && livePrice) {
      setAssumptions((prev) => ({
        ...prev,
        networkHashrateEHs: liveHashrate,
        btcPriceUSD: livePrice,
      }))
    }
  }, [liveHashrate, livePrice])

  const result = useMemo(
    () => calculateMiningProfitability({
      hashrate, hashrateUnit, powerWatts,
      electricityCostPerKwh: electricityCost,
      poolFeePercent: poolFee,
      assumptions,
    }),
    [hashrate, hashrateUnit, powerWatts, electricityCost, poolFee, assumptions]
  )

  const profitable = result.profitUSD.daily >= 0

  useEffect(() => {
    onResult?.({ profitDaily: result.profitUSD.daily, revenueDaily: result.revenueUSD.daily, btcDaily: result.btc.daily })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.profitUSD.daily])

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-ink-muted">Hashrate</label>
          <div className="flex gap-2">
            <input
              value={hashrate}
              onChange={(e) => setHashrate(e.target.value.replace(/[^0-9.]/g, ''))}
              inputMode="decimal"
              className="numeric h-11 flex-1 rounded-lg border border-base-border bg-base px-3.5 text-base text-ink outline-none focus-visible:border-amber/60"
            />
            <select
              value={hashrateUnit}
              onChange={(e) => setHashrateUnit(e.target.value)}
              className="h-11 rounded-lg border border-base-border bg-base px-3 text-sm text-ink outline-none focus-visible:border-amber/60"
            >
              {Object.keys(HASHRATE_UNITS).map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>
        <Field label="Power consumption" suffix="W" value={powerWatts} onChange={setPowerWatts} />
        <Field label="Electricity cost" prefix="$" suffix="/ kWh" value={electricityCost} onChange={setElectricityCost} />
        <Field label="Pool fee" suffix="%" value={poolFee} onChange={setPoolFee} />
      </div>

      <button
        onClick={() => setShowAssumptions((v) => !v)}
        className="flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
      >
        <Icon name="ChevronRight" size={13} className={`transition-transform ${showAssumptions ? 'rotate-90' : ''}`} />
        Network assumptions (editable)
      </button>

      {showAssumptions && (
        <div className="grid gap-3 rounded-lg border border-base-border bg-base p-4 sm:grid-cols-3">
          <Field
            label="Network hashrate"
            suffix="EH/s"
            value={String(assumptions.networkHashrateEHs)}
            onChange={(v) => setAssumptions((a) => ({ ...a, networkHashrateEHs: v }))}
          />
          <Field
            label="Block reward"
            suffix="BTC"
            value={String(assumptions.blockReward)}
            onChange={(v) => setAssumptions((a) => ({ ...a, blockReward: v }))}
          />
          <Field
            label="BTC price"
            prefix="$"
            value={String(assumptions.btcPriceUSD)}
            onChange={(v) => setAssumptions((a) => ({ ...a, btcPriceUSD: v }))}
          />
        </div>
      )}

      <div className={`rounded-xl border p-4 text-center ${profitable ? 'border-ok/30 bg-ok/5' : 'border-err/30 bg-err/5'}`}>
        <p className="text-xs text-ink-faint">Estimated daily profit</p>
        <p className={`numeric mt-1 text-3xl font-semibold ${profitable ? 'text-ok' : 'text-err'}`}>
          {formatUSD(result.profitUSD.daily)}
        </p>
        <p className="numeric text-xs text-ink-faint">{(result.shareOfNetwork * 100).toExponential(2)}% of network hashrate</p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
        <span className="text-ink-faint">Daily</span>
        <span className="text-ink-faint">Monthly</span>
        <span className="text-ink-faint">Annual</span>
      </div>
      <Row label="Revenue" data={result.revenueUSD} format={formatUSD} />
      <Row label="Electricity" data={result.electricityCostUSD} format={(v) => `-${formatUSD(v)}`} accent="text-err" />
      <Row label="BTC mined" data={result.btc} format={(v) => `${formatBTC(v)} BTC`} />
    </div>
  )
}

function Field({ label, prefix, suffix, value, onChange }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-ink-muted">{label}</label>
      <div className="flex items-center rounded-lg border border-base-border bg-base px-3.5 focus-within:border-amber/60">
        {prefix && <span className="text-xs text-ink-faint">{prefix}</span>}
        <input
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
          inputMode="decimal"
          className="numeric h-11 w-full bg-transparent px-1.5 text-base text-ink outline-none"
        />
        {suffix && <span className="whitespace-nowrap text-xs text-ink-faint">{suffix}</span>}
      </div>
    </div>
  )
}

function Row({ label, data, format, accent = 'text-ink' }) {
  return (
    <div className="grid grid-cols-4 items-center gap-2.5 rounded-lg border border-base-border bg-base px-3.5 py-2.5">
      <span className="text-xs text-ink-muted">{label}</span>
      <span className={`numeric text-center text-sm ${accent}`}>{format(data.daily)}</span>
      <span className={`numeric text-center text-sm ${accent}`}>{format(data.monthly)}</span>
      <span className={`numeric text-center text-sm ${accent}`}>{format(data.annual)}</span>
    </div>
  )
}
