# Bitcoin Toolbox

A professional, fully client-side Bitcoin utility suite — unit conversion, fee and transaction-size estimation, address validation with real cryptographic checksum verification, a DCA simulator, mining profitability modeling, and a halving countdown. Synchronized in real time with live Bitcoin network statistics.

## Tech stack

- **React 18 + Vite** — app shell and dev/build tooling
- **Tailwind CSS** — design system via CSS variables / extended theme tokens
- **Framer Motion** — micro-interactions, expand/collapse, toasts
- **Recharts** — the DCA accumulation chart
- **lucide-react** — icon set

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint      # ESLint
```

Requires Node 18+.

## Product specification (summary)

| Area | Detail |
|---|---|
| Audience | Bitcoin users, developers, miners, learners |
| Architecture | 100% client-side SPA, no backend server, zero tracking |
| Live Data | Live-synced network statistics fetched directly from public APIs with local cache fallbacks |
| Persistence | `localStorage` only — theme, favorites, and live stats cache (nothing sensitive) |
| Calculations | All math lives in `src/lib/*` as pure, testable functions, independent of any UI framework |
| Address validation | Real Base58Check (double SHA-256) and Bech32/Bech32m (BIP173/BIP350) checksum verification — implemented from spec with character set checks |
| Design | Obsidian-inspired dark mode, signature amber accent, monospace numerals for numeric readouts |

## Component architecture

```
App
├─ ThemeProvider          (dark/light, persisted)
│  └─ ToastProvider        (notification queue)
│     └─ LiveDataProvider     (mempool stats, fees, spot price context)
│        └─ FavoritesProvider (starred tools, persisted)
│           └─ AppShell
│              ├─ Navbar            (logo, live ticker ribbon, Built for Digital Heroes button, search, theme)
│              ├─ Hero              (headline + live denomination ladder)
│              ├─ ToolsDashboard     (expandable card grid with collapsed previews, quick actions)
│              │  ├─ UnitConverter
│              │  ├─ FeeCalculator
│              │  ├─ TxSizeEstimator
│              │  ├─ AddressValidator
│              │  ├─ DCACalculator
│              │  ├─ MiningCalculator
│              │  └─ HalvingCountdown
│              ├─ KnowledgeHub
│              │  ├─ FactCard
│              │  ├─ AddressTypeCard
│              │  └─ FeeMarketCard
│              ├─ Footer            (credits + Digital Heroes attribution)
│              ├─ CommandPalette    (Ctrl+K search across tools + knowledge hub)
│              └─ ToastContainer
```

Each calculator is an independent component that owns its own input state and reports its latest result upward via an `onResult` callback, which feeds the dashboard's **Quick Actions** and generates dynamic collapsed preview status tags.

## Folder structure

```
bitcoin-toolbox/
├─ index.html
├─ tailwind.config.js
├─ vite.config.js
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ index.css
│  ├─ lib/                      # pure calculation logic, no React
│  │  ├─ bitcoinUnits.js
│  │  ├─ feeCalculations.js
│  │  ├─ txSizeEstimator.js
│  │  ├─ addressValidator.js
│  │  ├─ dcaSimulator.js
│  │  ├─ historicalPrices.js     # pre-compiled monthly close price fallback
│  │  ├─ miningCalculator.js
│  │  ├─ halvingCalculator.js
│  │  ├─ formatters.js
│  │  ├─ toolsRegistry.js       # single source of truth for nav/search/dashboard
│  │  └─ crypto/
│  │     ├─ sha256.js           # FIPS 180-4 SHA-256, sync
│  │     ├─ base58.js           # Base58Check decode + verify
│  │     └─ bech32.js           # Bech32 / Bech32m decode + verify (BIP173/350)
│  ├─ hooks/
│  │  ├─ useLocalStorage.js
│  │  ├─ useCopyToClipboard.js
│  │  └─ useKeyboardShortcut.js
│  ├─ context/
│  │  ├─ ThemeContext.jsx
│  │  ├─ ToastContext.jsx
│  │  ├─ LiveDataContext.jsx    # handles network fetching, polling & fallback caching
│  │  └─ FavoritesContext.jsx
│  └─ components/
│     ├─ layout/   (Navbar, Hero, Footer)
│     ├─ ui/        (Card, Button, CopyButton, Icon, ToastContainer, CommandPalette)
│     ├─ tools/     (the 7 calculators + ToolsDashboard)
│     └─ knowledge/ (KnowledgeHub + its 3 cards)
└─ README.md
```

## Notable implementation details

- **Real-Time Blockchain Syncing**: The application integrates a client-side provider that polls the public `mempool.space` API every 30 seconds for live network state (block height, spot price, recommended transaction fee tiers, and difficulty adjusted network hashrate). Statistics are automatically cached in local storage to serve as a fallback when offline or rate-limited.
- **Address validation is real, not cosmetic**: `src/lib/crypto/` contains a from-spec SHA-256, Base58Check decoder, and Bech32/Bech32m decoder. In addition to checksum validation, the interface performs character set verification, throwing precise warnings (e.g. noting forbidden characters) and visualizes the decoded payload.
- **Dynamic Historical DCA Backtesting**: Rather than using a static flat price, the DCA simulator fetches 5 years of daily Bitcoin price history from the Blockchain.info API on mount, samples calendar month closes, and simulates portfolio value accumulation.
- **Transaction size estimates**: Uses standard per-script-type vByte weights (legacy/P2SH/native SegWit/Taproot) consistent with Bitcoin Optech weights. Dynamically adjusts version overhead (10.0 vB for legacy vs 10.5 vB for SegWit) and enforces minimum input constraints.


---

Built by **Raunak Kumar** · [raunakumar.27@gmail.com](mailto:raunakumar.27@gmail.com) · [github.com/r27-pixel](https://github.com/r27-pixel)
