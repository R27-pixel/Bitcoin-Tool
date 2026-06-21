import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const LiveDataContext = createContext(null)

const FALLBACK_DATA = {
  price: 65000,
  blockHeight: 954000,
  hashrate: 700, // EH/s
  fees: {
    low: 3,
    medium: 12,
    high: 28,
  },
  isLive: false,
}

const CACHE_KEY = 'btx-live-cache'

export function LiveDataProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY)
      if (cached) {
        const parsed = JSON.parse(cached)
        return { ...parsed, isLive: true } // Mark as live if loaded from cache initially
      }
    } catch (e) {
      // Ignore cache load failure
    }
    return FALLBACK_DATA
  })
  const [isLoading, setIsLoading] = useState(true)

  const fetchLiveData = useCallback(async () => {
    setIsLoading(true)
    try {
      // 1. Fetch recommended fees
      const feeRes = await fetch('https://mempool.space/api/v1/fees/recommended')
      const feeData = await feeRes.json()

      // 2. Fetch block tip height
      const heightRes = await fetch('https://mempool.space/api/blocks/tip/height')
      const heightText = await heightRes.text()
      const heightNum = parseInt(heightText.trim(), 10)

      // 3. Fetch difficulty/hashrate estimation
      const diffRes = await fetch('https://mempool.space/api/v1/difficulty-adjustment')
      const diffData = await diffRes.json()
      const hashrateNum = diffData.estimatedHashrate
        ? Math.round(diffData.estimatedHashrate / 1e18) // Convert H/s to EH/s
        : FALLBACK_DATA.hashrate

      // 4. Fetch BTC spot price
      const priceRes = await fetch('https://mempool.space/api/v1/prices')
      const priceData = await priceRes.json()
      const priceNum = priceData.USD ? Math.round(priceData.USD) : FALLBACK_DATA.price

      const newLiveData = {
        price: priceNum,
        blockHeight: isNaN(heightNum) ? FALLBACK_DATA.blockHeight : heightNum,
        hashrate: hashrateNum,
        fees: {
          low: feeData.economyFee ?? feeData.minimumFee ?? FALLBACK_DATA.fees.low,
          medium: feeData.halfHourFee ?? feeData.hourFee ?? FALLBACK_DATA.fees.medium,
          high: feeData.fastestFee ?? FALLBACK_DATA.fees.high,
        },
        isLive: true,
        lastUpdated: new Date().toISOString(),
      }

      setData(newLiveData)
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(newLiveData))
      } catch (e) {
        // Silent catch for quota limits
      }
    } catch (error) {
      console.error('Failed to fetch live Bitcoin network data, using fallback/cached data:', error)
      // Keep existing data but set isLive to false
      setData((prev) => ({ ...prev, isLive: false }))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLiveData()
    // Poll every 30 seconds
    const interval = setInterval(fetchLiveData, 30000)
    return () => clearInterval(interval)
  }, [fetchLiveData])

  return (
    <LiveDataContext.Provider value={{ ...data, isLoading, refetch: fetchLiveData }}>
      {children}
    </LiveDataContext.Provider>
  )
}

export function useLiveData() {
  const ctx = useContext(LiveDataContext)
  if (!ctx) throw new Error('useLiveData must be used within a LiveDataProvider')
  return ctx
}
