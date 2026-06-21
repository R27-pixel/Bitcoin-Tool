/**
 * Simulates a monthly DCA strategy against actual historical price history.
 * If priceHistory is provided, it buys monthly at that month's historical price.
 * The final portfolio value is calculated using the current live price.
 */
export function simulateDCA(monthlyInvestment, btcPrice, months, priceHistory = []) {
  const monthly = Number(monthlyInvestment) || 0
  const currentPrice = Number(btcPrice) || 0
  const duration = Math.max(1, Math.round(Number(months) || 0))

  const history = []
  let totalInvested = 0
  let totalBTC = 0

  // Slice history to match duration (e.g. last 12 months)
  const startIdx = Math.max(0, priceHistory.length - duration)
  const slicedHistory = priceHistory.slice(startIdx)

  const paddingLength = Math.max(0, duration - slicedHistory.length)
  const simulatedTimeline = []

  const fallbackPrice = slicedHistory.length > 0 ? slicedHistory[0].price : currentPrice

  // If requested months exceed available history, pad with fallback price
  for (let i = 0; i < paddingLength; i++) {
    simulatedTimeline.push({
      price: fallbackPrice,
      label: `m -${paddingLength - i}`,
    })
  }

  slicedHistory.forEach((item, index) => {
    const label = item.date
      ? new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
      : `m ${index + 1}`
    simulatedTimeline.push({
      price: item.price,
      label,
    })
  })

  // Set the final month's price to the current live BTC price for current evaluation
  if (simulatedTimeline.length > 0 && currentPrice > 0) {
    simulatedTimeline[simulatedTimeline.length - 1].price = currentPrice
  }

  simulatedTimeline.forEach((point, i) => {
    totalInvested += monthly
    const btcBought = point.price > 0 ? monthly / point.price : 0
    totalBTC += btcBought
    history.push({
      month: i + 1,
      label: point.label,
      invested: Math.round(totalInvested * 100) / 100,
      btc: totalBTC,
      value: Math.round(totalBTC * point.price * 100) / 100,
    })
  })

  const currentValue = totalBTC * currentPrice
  const avgCostBasis = totalBTC > 0 ? totalInvested / totalBTC : 0

  return {
    totalInvested: Math.round(totalInvested * 100) / 100,
    totalBTC,
    avgCostBasis,
    currentValue: Math.round(currentValue * 100) / 100,
    unrealizedPnL: Math.round((currentValue - totalInvested) * 100) / 100,
    history,
  }
}
