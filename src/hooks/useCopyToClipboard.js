import { useCallback, useRef, useState } from 'react'
import { useToast } from '../context/ToastContext.jsx'

/**
 * Returns `copy(text, key)` and `isCopied(key)` so any number of copy
 * buttons on a page can each show their own "Copied" state independently.
 */
export function useCopyToClipboard() {
  const [copiedKey, setCopiedKey] = useState(null)
  const timeoutRef = useRef(null)
  const { showToast } = useToast()

  const copy = useCallback(async (text, key = text) => {
    try {
      await navigator.clipboard.writeText(String(text))
      setCopiedKey(key)
      showToast('Copied to clipboard', 'success')
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopiedKey(null), 1600)
    } catch {
      showToast('Could not copy — copy manually', 'error')
    }
  }, [showToast])

  const isCopied = useCallback((key) => copiedKey === key, [copiedKey])

  return { copy, isCopied }
}
