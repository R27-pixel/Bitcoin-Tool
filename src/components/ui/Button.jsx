const VARIANTS = {
  primary: 'bg-amber text-base hover:brightness-110 shadow-glow',
  secondary: 'bg-base-panelhover text-ink border border-base-border hover:border-amber/40',
  ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-base-panelhover',
  danger: 'bg-err/10 text-err border border-err/30 hover:bg-err/20',
}

const SIZES = {
  sm: 'h-8 px-3 text-sm gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2',
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg font-medium transition-all duration-150 active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
