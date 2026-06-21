/**
 * Single source of truth for every tool in the dashboard. Adding a tool
 * here automatically wires it into the dashboard grid, the command
 * palette search, and the favorites system.
 */
export const TOOLS = [
  {
    id: 'converter',
    title: 'Unit Converter',
    description: 'Convert instantly between BTC, mBTC, bits, and satoshis.',
    icon: 'ArrowLeftRight',
    keywords: ['btc', 'sats', 'satoshi', 'mbtc', 'bits', 'convert', 'denomination'],
  },
  {
    id: 'fees',
    title: 'Fee Calculator',
    description: 'Work out a transaction fee from size and fee rate.',
    icon: 'Receipt',
    keywords: ['fee', 'vbyte', 'sat/vb', 'cost', 'transaction'],
  },
  {
    id: 'tx-size',
    title: 'Transaction Size Estimator',
    description: 'Estimate vBytes and fee tiers before you broadcast.',
    icon: 'Ruler',
    keywords: ['size', 'vbyte', 'inputs', 'outputs', 'taproot', 'segwit', 'legacy'],
  },
  {
    id: 'address',
    title: 'Address Validator',
    description: 'Verify checksum and identify the script type of any address.',
    icon: 'ShieldCheck',
    keywords: ['address', 'validate', 'bech32', 'base58', 'taproot', 'checksum'],
  },
  {
    id: 'dca',
    title: 'DCA Calculator',
    description: 'Model a recurring buy strategy and see accumulated cost basis.',
    icon: 'LineChart',
    keywords: ['dca', 'dollar cost average', 'invest', 'accumulate', 'chart'],
  },
  {
    id: 'mining',
    title: 'Mining Profitability',
    description: 'Estimate revenue and margin from hashrate and power cost.',
    icon: 'Cpu',
    keywords: ['mining', 'hashrate', 'asic', 'power', 'profitability', 'pool'],
  },
  {
    id: 'halving',
    title: 'Halving Countdown',
    description: 'Track blocks remaining until the next subsidy halving.',
    icon: 'Hourglass',
    keywords: ['halving', 'block reward', 'subsidy', 'countdown'],
  },
]

export const KNOWLEDGE_SECTIONS = [
  {
    id: 'facts',
    title: 'Bitcoin Facts',
    description: 'Genesis block, supply, and the constants of the network.',
    icon: 'Sparkles',
    keywords: ['genesis', 'supply', 'facts', 'block time'],
  },
  {
    id: 'address-types',
    title: 'Address Types',
    description: 'P2PKH, P2SH, P2WPKH, and P2TR explained.',
    icon: 'KeyRound',
    keywords: ['p2pkh', 'p2sh', 'p2wpkh', 'p2tr', 'script'],
  },
  {
    id: 'fee-market',
    title: 'Fee Market',
    description: 'How block space gets priced when blocks are full.',
    icon: 'TrendingUp',
    keywords: ['fee market', 'mempool', 'rbf', 'cpfp'],
  },
]

export function findTool(id) {
  return TOOLS.find((t) => t.id === id)
}
