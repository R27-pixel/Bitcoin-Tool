/**
 * Mining profitability model.
 *
 * dailyBTC = (yourHashrate / networkHashrate) * blocksPerDay * blockReward * (1 - poolFee)
 *
 * Network hashrate, BTC price, and block reward are editable assumptions
 * (defaults are order-of-magnitude placeholders — replace with current
 * figures from a source like mempool.space for an accurate estimate).
 */

export const HASHRATE_UNITS = {
  'TH/s': 1e12,
  'PH/s': 1e15,
  'EH/s': 1e18,
}

export const DEFAULT_MINING_ASSUMPTIONS = {
  networkHashrateEHs: 700, // EH/s
  blockReward: 3.125, // BTC, post-2024 halving
  blocksPerDay: 144, // 10-minute average block time
  btcPriceUSD: 65000,
}

export function calculateMiningProfitability({
  hashrate,
  hashrateUnit,
  powerWatts,
  electricityCostPerKwh,
  poolFeePercent,
  assumptions = DEFAULT_MINING_ASSUMPTIONS,
}) {
  const yourHashHs = (Number(hashrate) || 0) * (HASHRATE_UNITS[hashrateUnit] ?? HASHRATE_UNITS['TH/s'])
  const networkHashHs = (Number(assumptions.networkHashrateEHs) || 0) * HASHRATE_UNITS['EH/s']
  const poolFee = Math.min(1, Math.max(0, (Number(poolFeePercent) || 0) / 100))

  const shareOfNetwork = networkHashHs > 0 ? yourHashHs / networkHashHs : 0
  const grossBTCPerDay = shareOfNetwork * assumptions.blocksPerDay * assumptions.blockReward
  const netBTCPerDay = grossBTCPerDay * (1 - poolFee)
  const revenueUSDPerDay = netBTCPerDay * assumptions.btcPriceUSD

  const powerKw = (Number(powerWatts) || 0) / 1000
  const electricityCostPerDay = powerKw * 24 * (Number(electricityCostPerKwh) || 0)

  const profitPerDay = revenueUSDPerDay - electricityCostPerDay

  const scale = (perDay) => ({
    daily: perDay,
    monthly: perDay * 30,
    annual: perDay * 365,
  })

  return {
    shareOfNetwork,
    btc: scale(netBTCPerDay),
    revenueUSD: scale(revenueUSDPerDay),
    electricityCostUSD: scale(electricityCostPerDay),
    profitUSD: scale(profitPerDay),
  }
}
