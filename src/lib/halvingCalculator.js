/**
 * Halving countdown math. Block height is a user-editable assumption
 * (this is a fully client-side app with no chain-data API) — defaults
 * are a reasonable estimate as of mid-2026 based on average block time
 * since the April 2024 halving, but should be corrected against a live
 * explorer for precision.
 */

export const HALVING_INTERVAL_BLOCKS = 210_000
export const AVG_BLOCK_MINUTES = 10
export const GENESIS_REWARD = 50

export const DEFAULT_HALVING_ASSUMPTIONS = {
  currentBlockHeight: 954_000, // editable — estimate for mid-2026
}

export function getHalvingEpoch(blockHeight) {
  return Math.floor(blockHeight / HALVING_INTERVAL_BLOCKS)
}

export function getBlockReward(blockHeight) {
  const epoch = getHalvingEpoch(blockHeight)
  return GENESIS_REWARD / Math.pow(2, epoch)
}

export function calculateHalvingCountdown(currentBlockHeight) {
  const height = Math.max(0, Math.round(Number(currentBlockHeight) || 0))
  const epoch = getHalvingEpoch(height)
  const nextHalvingBlock = (epoch + 1) * HALVING_INTERVAL_BLOCKS
  const blocksRemaining = nextHalvingBlock - height
  const minutesRemaining = blocksRemaining * AVG_BLOCK_MINUTES
  const daysRemaining = minutesRemaining / (60 * 24)

  const estimatedDate = new Date()
  estimatedDate.setMinutes(estimatedDate.getMinutes() + minutesRemaining)

  return {
    currentReward: getBlockReward(height),
    nextReward: getBlockReward(nextHalvingBlock),
    nextHalvingBlock,
    blocksRemaining,
    daysRemaining,
    estimatedDate,
    progressPercent: ((height % HALVING_INTERVAL_BLOCKS) / HALVING_INTERVAL_BLOCKS) * 100,
  }
}
