import { useEffect, useMemo, useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { simulateDCA } from '../../lib/dcaSimulator.js'
import { HISTORICAL_MONTHLY_PRICES } from '../../lib/historicalPrices.js'
import { formatUSD, formatBTC } from '../../lib/formatters.js'
import { useLiveData } from '../../context/LiveDataContext.jsx'

export function DCACalculator({ onResult }) {
  const { price: livePrice } = useLiveData()
  const [monthly, setMonthly] = useState('100')
  const [price, setPrice] = useState(String(livePrice))
  const [months, setMonths] = useState('24')
  const [fetchedHistory, setFetchedHistory] = useState([])
  const [isLoadingHistory, setIsLoadingHistory] = useState(true)

  useEffect(() => {
    if (livePrice) {
      setPrice(String(livePrice))
    }
  }, [livePrice])

  // Fetch daily chart history on mount and process it to monthly close points
  useEffect(() => {
    let active = true
    async function fetchChartData() {
      setIsLoadingHistory(true)
      try {
        const res = await fetch('https://api.blockchain.info/charts/market-price?timespan=5years&format=json&cors=true')
        const data = await res.json()
        if (data && Array.isArray(data.values) && active) {
          const sampled = []
          const seenMonths = new Set()

          // Traverse backwards from today to get month-end closing prices
          for (let i = data.values.length - 1; i >= 0; i--) {
            const point = data.values[i]
            const date = new Date(point.x * 1000)
            const yearMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`

            if (!seenMonths.has(yearMonth)) {
              seenMonths.add(yearMonth)
              sampled.push({
                date: date.toISOString().split('T')[0],
                price: Math.round(point.y),
              })
            }
          }
          sampled.reverse()
          setFetchedHistory(sampled)
        }
      } catch (err) {
        console.error('Failed to fetch live history, falling back to local dataset:', err)
      } finally {
        if (active) setIsLoadingHistory(false)
      }
    }
    fetchChartData()
    return () => {
      active = false
    }
  }, [])

  const activeHistory = useMemo(() => {
    return fetchedHistory.length > 0 ? fetchedHistory : HISTORICAL_MONTHLY_PRICES
  }, [fetchedHistory])

  const result = useMemo(() => {
    return simulateDCA(monthly, price, months, activeHistory)
  }, [monthly, price, months, activeHistory])

  const pnlPositive = result.unrealizedPnL >= 0

  useEffect(() => {
    onResult?.({
      totalInvested: result.totalInvested,
      totalBTC: result.totalBTC,
      avgCostBasis: result.avgCostBasis,
      unrealizedPnL: result.unrealizedPnL,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.totalInvested, result.totalBTC, result.unrealizedPnL])

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Monthly investment" prefix="$" value={monthly} onChange={setMonthly} />
        <Field label="BTC evaluation price" prefix="$" value={price} onChange={setPrice} />
        <Field label="Duration" suffix="months" value={months} onChange={setMonths} />
      </div>

      <div className="h-56 rounded-xl border border-base-border bg-base p-3 relative">
        {isLoadingHistory && fetchedHistory.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center bg-base/50 backdrop-blur-sm z-10 text-xs text-ink-muted">
            Fetching chart history...
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={result.history} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="investedFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B8E96" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#8B8E96" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="valueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F2A33C" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#F2A33C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#232730" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: '#5C5F66', fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#5C5F66', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} width={40} />
            <Tooltip
              contentStyle={{ background: '#131519', border: '1px solid #232730', borderRadius: 8, fontSize: 11 }}
              labelFormatter={(label) => `Interval: ${label}`}
              formatter={(v, name) => [formatUSD(v), name === 'invested' ? 'Invested' : 'Value']}
            />
            <Area type="monotone" dataKey="invested" stroke="#8B8E96" fill="url(#investedFill)" strokeWidth={1.5} name="invested" />
            <Area type="monotone" dataKey="value" stroke="#F2A33C" fill="url(#valueFill)" strokeWidth={2} name="value" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-4">
        <Stat label="Total invested" value={formatUSD(result.totalInvested)} />
        <Stat label="BTC accumulated" value={`${formatBTC(result.totalBTC, 6)} BTC`} />
        <Stat label="Avg. cost basis" value={formatUSD(result.avgCostBasis)} />
        <Stat
          label="Unrealized P&L"
          value={`${pnlPositive ? '+' : ''}${formatUSD(result.unrealizedPnL)} (${result.totalInvested > 0 ? Math.round((result.unrealizedPnL / result.totalInvested) * 100) : 0}%)`}
          accent={pnlPositive ? 'text-ok' : 'text-err'}
        />
      </div>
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
        {suffix && <span className="text-xs text-ink-faint">{suffix}</span>}
      </div>
    </div>
  )
}

function Stat({ label, value, accent = 'text-ink' }) {
  return (
    <div className="rounded-lg border border-base-border bg-base p-3.5">
      <p className="text-[11px] text-ink-faint">{label}</p>
      <p className={`numeric mt-1 text-sm font-semibold truncate ${accent}`}>{value}</p>
    </div>
  )
}
