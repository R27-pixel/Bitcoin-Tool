import { useEffect } from 'react'

/**
 * Registers a global keydown listener for a single shortcut combo.
 * `combo` examples: 'mod+k', 'escape', '/'
 */
export function useKeyboardShortcut(combo, handler, deps = []) {
  useEffect(() => {
    function onKeyDown(e) {
      const isMod = e.metaKey || e.ctrlKey
      const key = e.key.toLowerCase()

      if (combo === 'mod+k' && isMod && key === 'k') {
        e.preventDefault()
        handler(e)
      } else if (combo === 'escape' && key === 'escape') {
        handler(e)
      } else if (combo === key && !isMod && !e.altKey) {
        // Ignore single-key shortcuts while typing in inputs/textareas
        const tag = document.activeElement?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA') return
        handler(e)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
