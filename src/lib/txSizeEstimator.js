/**
 * Approximate transaction size estimator.
 *
 * Sizes below are the commonly used vByte approximations for each
 * script type (consistent with the widely cited Bitcoin Optech size
 * calculator). They are estimates only — real signatures vary by a
 * few bytes and exact size also depends on input/output mixing.
 */

export const ADDRESS_TYPES = {
  legacy: { label: 'Legacy', sub: 'P2PKH · 1...', input: 148, output: 34 },
  p2sh: { label: 'SegWit (P2SH)', sub: 'P2SH-P2WPKH · 3...', input: 91, output: 32 },
  segwit: { label: 'Native SegWit', sub: 'P2WPKH · bc1q...', input: 68, output: 31 },
  taproot: { label: 'Taproot', sub: 'P2TR · bc1p...', input: 57.5, output: 43 },
}

const TX_OVERHEAD_VBYTES = 10.5 // version + locktime + segwit marker/flag + varints

// Static reference fee tiers (sat/vB) used as fallback to translate size into cost.
export const STATIC_FEE_TIERS = {
  low: 3,
  medium: 12,
  high: 28,
}

export function estimateTxSize(numInputs, numOutputs, addressType, customFeeRates = STATIC_FEE_TIERS) {
  const def = ADDRESS_TYPES[addressType] ?? ADDRESS_TYPES.segwit
  const inputs = Math.max(0, Number(numInputs) || 0)
  const outputs = Math.max(0, Number(numOutputs) || 0)

  if (inputs === 0 || outputs === 0) {
    return {
      vbytes: 0,
      fees: {
        low: 0,
        medium: 0,
        high: 0,
      },
    }
  }

  // Adjust overhead for legacy (no witness data = no segwit marker/flag, which is 10 vBytes, not 10.5)
  const isSegwit = addressType !== 'legacy'
  const overhead = isSegwit ? TX_OVERHEAD_VBYTES : 10.0

  const vbytes = overhead + inputs * def.input + outputs * def.output

  const fees = Object.fromEntries(
    Object.entries(customFeeRates).map(([tier, rate]) => [tier, Math.round(vbytes * rate)])
  )

  return { vbytes: Math.round(vbytes * 10) / 10, fees }
}
