import { Icon } from './Icon.jsx'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard.js'

export function CopyButton({ value, label = 'Copy', copyKey, className = '' }) {
  const { copy, isCopied } = useCopyToClipboard()
  const key = copyKey ?? value
  const copied = isCopied(key)

  return (
    <button
      type="button"
      onClick={() => copy(value, key)}
      disabled={!value}
      aria-label={`${label} ${value}`}
      className={`inline-flex items-center gap-1.5 rounded-md border border-base-border bg-base-panelhover px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink hover:border-amber/40 disabled:opacity-30 disabled:pointer-events-none ${className}`}
    >
      <Icon name={copied ? 'Check' : 'Copy'} size={13} className={copied ? 'text-ok' : ''} />
      {copied ? 'Copied' : label}
    </button>
  )
}
