/**
 * fee (sats) = transaction size (vBytes) * fee rate (sat/vB)
 */
import { SATS_PER_BTC } from './bitcoinUnits.js'

export function calculateFee(vbytes, satPerVByte) {
  const size = Number(vbytes) || 0
  const rate = Number(satPerVByte) || 0
  const totalSats = Math.round(size * rate)
  return {
    totalSats,
    totalBTC: totalSats / SATS_PER_BTC,
  }
}

// Reference points so users can sanity-check where their fee rate sits.
export const FEE_RATE_REFERENCE = [
  { label: 'No rush', satPerVByte: 1, tone: 'low' },
  { label: 'Economy', satPerVByte: 5, tone: 'low' },
  { label: 'Standard', satPerVByte: 15, tone: 'mid' },
  { label: 'Priority', satPerVByte: 30, tone: 'mid' },
  { label: 'Next block', satPerVByte: 60, tone: 'high' },
]
