import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TOOLS } from '../../lib/toolsRegistry.js'
import { Icon } from '../ui/Icon.jsx'
import { Button } from '../ui/Button.jsx'
import { useFavorites } from '../../context/FavoritesContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard.js'

import { UnitConverter } from './UnitConverter.jsx'
import { FeeCalculator } from './FeeCalculator.jsx'
import { TxSizeEstimator } from './TxSizeEstimator.jsx'
import { AddressValidator } from './AddressValidator.jsx'
import { DCACalculator } from './DCACalculator.jsx'
import { MiningCalculator } from './MiningCalculator.jsx'
import { HalvingCountdown } from './HalvingCountdown.jsx'

const TOOL_COMPONENTS = {
  converter: UnitConverter,
  fees: FeeCalculator,
  'tx-size': TxSizeEstimator,
  address: AddressValidator,
  dca: DCACalculator,
  mining: MiningCalculator,
  halving: HalvingCountdown,
}

export function ToolsDashboard({ expandedId, onExpandedChange }) {
  const [resetKey, setResetKey] = useState(0)
  const resultsRef = useRef({
    converter: {
      btc: 1,
      sats: 100000000,
      unit: 'BTC',
      amount: '1',
    },
  })
  const [previews, setPreviews] = useState({})
  const { isFavorite, toggleFavorite, favorites } = useFavorites()
  const { showToast } = useToast()
  const { copy } = useCopyToClipboard()

  const handleResult = useCallback((toolId, data) => {
    resultsRef.current[toolId] = data

    let previewText = ''
    if (toolId === 'converter') {
      const amountStr = data.amount || '0'
      const unitStr = data.unit || 'BTC'
      const satsVal = data.sats || 0
      previewText = `${amountStr} ${unitStr} = ${satsVal.toLocaleString()} sats`
    } else if (toolId === 'fees') {
      previewText = `${data.totalSats ? data.totalSats.toLocaleString() : 0} sats (${data.vbytes} vB @ ${data.rate} sat/vB)`
    } else if (toolId === 'tx-size') {
      previewText = `${data.vbytes} vB (${data.addressType})`
    } else if (toolId === 'address') {
      if (data.address) {
        previewText = data.valid ? `${data.type} (${data.network})` : 'Invalid address'
      }
    } else if (toolId === 'dca') {
      previewText = `${data.totalBTC ? data.totalBTC.toFixed(4) : 0} BTC ($${data.totalInvested ? data.totalInvested.toLocaleString() : 0} invested)`
    } else if (toolId === 'mining') {
      const dailyProfit = data.profitDaily || 0
      previewText = `${dailyProfit >= 0 ? '+' : ''}$${dailyProfit.toFixed(2)}/day`
    } else if (toolId === 'halving') {
      previewText = `${data.blocksRemaining ? data.blocksRemaining.toLocaleString() : 0} blocks remaining`
    }

    setPreviews((prev) => {
      if (prev[toolId] === previewText) return prev
      return { ...prev, [toolId]: previewText }
    })
  }, [])

  function resetAll() {
    resultsRef.current = {
      converter: {
        btc: 1,
        sats: 100000000,
        unit: 'BTC',
        amount: '1',
      },
    }
    setPreviews({})
    setResetKey((k) => k + 1)
    showToast('All calculators reset', 'success')
  }

  function exportResults() {
    const snapshot = {
      generatedAt: new Date().toISOString(),
      results: resultsRef.current,
    }
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bitcoin-toolbox-results-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Results exported', 'success')
  }

  function copyConverterValue(field) {
    const converter = resultsRef.current.converter
    if (!converter) {
      showToast('Open the Unit Converter first', 'error')
      return
    }
    copy(String(converter[field]), `qa-${field}`)
  }

  const orderedTools = [...TOOLS].sort((a, b) => Number(isFavorite(b.id)) - Number(isFavorite(a.id)))

  return (
    <section id="tools" className="px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Tools Dashboard</h2>
            <p className="mt-1.5 text-sm text-ink-muted">Seven calculators, computed live as you type. Click a card to expand it.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => copyConverterValue('btc')}>
              <Icon name="Copy" size={13} /> Copy BTC value
            </Button>
            <Button variant="secondary" size="sm" onClick={() => copyConverterValue('sats')}>
              <Icon name="Copy" size={13} /> Copy sats value
            </Button>
            <Button variant="secondary" size="sm" onClick={exportResults}>
              <Icon name="Download" size={13} /> Export results
            </Button>
            <Button variant="ghost" size="sm" onClick={resetAll}>
              <Icon name="RotateCcw" size={13} /> Reset all
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {orderedTools.map((tool) => {
            const ToolComponent = TOOL_COMPONENTS[tool.id]
            const expanded = expandedId === tool.id
            return (
              <motion.div
                layout
                key={tool.id}
                className={`overflow-hidden rounded-2xl border bg-base-panel shadow-panel transition-colors ${
                  expanded ? 'border-amber/40 sm:col-span-2' : 'border-base-border'
                }`}
              >
                <button
                  id={`tool-header-${tool.id}`}
                  onClick={() => onExpandedChange(expanded ? null : tool.id)}
                  aria-expanded={expanded}
                  aria-controls={`tool-panel-${tool.id}`}
                  className="flex w-full items-start gap-3 p-5 text-left outline-none focus-visible:ring-1 focus-visible:ring-amber/40"
                >
                  <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${expanded ? 'bg-amber/15 text-amber' : 'bg-base-panelhover text-ink-muted'}`}>
                    <Icon name={tool.icon} size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-[15px] font-semibold text-ink">{tool.title}</h3>
                      {favorites.includes(tool.id) && <Icon name="Star" size={12} className="fill-amber text-amber" />}
                    </div>
                    <p className="mt-0.5 text-sm text-ink-muted">{tool.description}</p>
                    {!expanded && previews[tool.id] && (
                      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-base px-2.5 py-1 font-mono text-[10px] font-semibold text-amber border border-base-border/50">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
                        {previews[tool.id]}
                      </div>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); toggleFavorite(tool.id) }}
                      className="grid h-8 w-8 place-items-center rounded-md text-ink-faint hover:text-amber bg-transparent border-none outline-none focus-visible:ring-1 focus-visible:ring-amber/40"
                      aria-label="Toggle favorite"
                    >
                      <Icon name="Star" size={15} className={isFavorite(tool.id) ? 'fill-amber text-amber' : ''} />
                    </button>
                    <Icon name="ChevronDown" size={16} className={`text-ink-faint transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`tool-panel-${tool.id}`}
                      role="region"
                      aria-labelledby={`tool-header-${tool.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="border-t border-base-border p-5 sm:p-6">
                        <ToolComponent key={resetKey} onResult={(data) => handleResult(tool.id, data)} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
