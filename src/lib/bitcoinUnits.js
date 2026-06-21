/**
 * Bitcoin denomination math.
 * Internally every conversion routes through satoshis (the atomic,
 * integer-safe unit) to avoid floating point drift between denominations.
 */

export const SATS_PER_BTC = 100_000_000
export const SATS_PER_MBTC = 100_000
export const SATS_PER_BIT = 100

export const UNITS = {
  BTC: { label: 'BTC', satsPerUnit: SATS_PER_BTC, precision: 8 },
  mBTC: { label: 'mBTC', satsPerUnit: SATS_PER_MBTC, precision: 5 },
  bits: { label: 'bits', satsPerUnit: SATS_PER_BIT, precision: 2 },
  sats: { label: 'sats', satsPerUnit: 1, precision: 0 },
}

export function toSats(amount, unit) {
  const def = UNITS[unit]
  if (!def || amount === '' || amount === null || amount === undefined) return 0
  const n = Number(amount)
  if (Number.isNaN(n)) return 0
  return Math.round(n * def.satsPerUnit)
}

export function fromSats(sats, unit) {
  const def = UNITS[unit]
  if (!def) return 0
  return sats / def.satsPerUnit
}

/**
 * Converts an amount from one unit to every other unit at once.
 * Returns a map keyed by unit name -> numeric value (not yet formatted).
 */
export function convertAll(amount, fromUnit) {
  const sats = toSats(amount, fromUnit)
  const result = {}
  for (const key of Object.keys(UNITS)) {
    result[key] = fromSats(sats, key)
  }
  return { sats, values: result }
}
