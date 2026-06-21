/**
 * Shared number-formatting helpers used across every calculator.
 * Keeping these in one place guarantees consistent precision and
 * locale formatting throughout the toolbox.
 */

export function formatNumber(value, maxFractionDigits = 8) {
  if (value === '' || value === null || value === undefined || Number.isNaN(value)) return ''
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: maxFractionDigits,
  }).format(value)
}

export function formatInt(value) {
  if (value === '' || value === null || value === undefined || Number.isNaN(value)) return ''
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)
}

export function formatUSD(value) {
  if (value === '' || value === null || value === undefined || Number.isNaN(value)) return ''
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatBTC(value, digits = 8) {
  if (value === '' || value === null || value === undefined || Number.isNaN(value)) return ''
  return Number(value).toFixed(digits).replace(/0+$/, '').replace(/\.$/, '.0')
}

export function clampNumber(value, min = -Infinity, max = Infinity) {
  const n = Number(value)
  if (Number.isNaN(n)) return min === -Infinity ? 0 : min
  return Math.min(max, Math.max(min, n))
}

export function safeParseFloat(value) {
  const n = parseFloat(value)
  return Number.isNaN(n) ? 0 : n
}
