import { useCallback, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { LiveDataProvider } from './context/LiveDataContext.jsx'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut.js'

import { Navbar } from './components/layout/Navbar.jsx'
import { Hero } from './components/layout/Hero.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { ToolsDashboard } from './components/tools/ToolsDashboard.jsx'
import { KnowledgeHub } from './components/knowledge/KnowledgeHub.jsx'
import { CommandPalette } from './components/ui/CommandPalette.jsx'
import { ToastContainer } from './components/ui/ToastContainer.jsx'

function AppShell() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [expandedTool, setExpandedTool] = useState(null)

  useKeyboardShortcut('mod+k', () => setPaletteOpen(true), [])

  const handleNavigate = useCallback((target) => {
    const [kind, id] = target.split(':')
    if (kind === 'tool') {
      setExpandedTool(id)
      requestAnimationFrame(() => {
        document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else if (kind === 'knowledge') {
      document.getElementById('knowledge')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero />
        <ToolsDashboard expandedId={expandedTool} onExpandedChange={setExpandedTool} />
        <KnowledgeHub />
      </main>
      <Footer />

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onNavigate={handleNavigate} />
      <ToastContainer />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <LiveDataProvider>
          <FavoritesProvider>
            <AppShell />
          </FavoritesProvider>
        </LiveDataProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
