import { useEffect, useMemo, useState } from 'react'
import { ADDRESS_TYPES, estimateTxSize } from '../../lib/txSizeEstimator.js'
import { formatNumber } from '../../lib/formatters.js'
import { useLiveData } from '../../context/LiveDataContext.jsx'

const TIER_LABELS = { low: 'Low priority', medium: 'Medium priority', high: 'High priority' }

export function TxSizeEstimator({ onResult }) {
  const { fees: liveFees } = useLiveData()
  const [inputs, setInputs] = useState('2')
  const [outputs, setOutputs] = useState('2')
  const [addressType, setAddressType] = useState('segwit')

  const { vbytes, fees } = useMemo(
    () => estimateTxSize(inputs, outputs, addressType, liveFees),
    [inputs, outputs, addressType, liveFees]
  )

  useEffect(() => {
    onResult?.({ vbytes, fees, addressType })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vbytes, addressType])

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Number of inputs" value={inputs} onChange={setInputs} />
        <Field label="Number of outputs" value={outputs} onChange={setOutputs} />
      </div>

      <div>
        <label className="mb-2 block text-xs font-medium text-ink-muted">Address type</label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {Object.entries(ADDRESS_TYPES).map(([key, def]) => (
            <button
              key={key}
              onClick={() => setAddressType(key)}
              className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                addressType === key ? 'border-amber/50 bg-amber/10' : 'border-base-border bg-base hover:border-base-border'
              }`}
            >
              <p className="text-sm font-medium text-ink">{def.label}</p>
              <p className="numeric text-[10px] text-ink-faint">{def.sub}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-amber/30 bg-amber/5 p-4 text-center">
        <p className="text-xs text-ink-faint">Estimated size</p>
        <p className="numeric mt-1 text-3xl font-semibold text-ink">{formatNumber(vbytes, 1)} <span className="text-sm text-ink-muted">vB</span></p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {Object.entries(fees).map(([tier, sats]) => (
          <div key={tier} className="rounded-lg border border-base-border bg-base p-3.5">
            <p className="text-[11px] text-ink-faint">{TIER_LABELS[tier]}</p>
            <p className="numeric mt-1 text-sm text-ink">{formatNumber(sats, 0)} sats</p>
            <p className="numeric text-[10px] text-ink-faint">{liveFees[tier]} sat/vB</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-ink-faint">
        Estimates use standard per-input/output vByte weights for each script type. Real
        signature sizes vary by a few bytes — treat this as a planning figure, not an exact one.
      </p>
    </div>
  )
}

function Field({ label, value, onChange }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-ink-muted">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, ''))}
        inputMode="numeric"
        className="numeric h-11 w-full rounded-lg border border-base-border bg-base px-3.5 text-base text-ink outline-none focus-visible:border-amber/60"
      />
    </div>
  )
}
