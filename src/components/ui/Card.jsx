export function Card({ children, className = '', ...props }) {
  return (
    <div
      className={`rounded-2xl border border-base-border bg-base-panel shadow-panel ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ icon, title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-base-border">
      <div className="flex items-start gap-3">
        {icon && (
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber/10 text-amber">
            {icon}
          </div>
        )}
        <div>
          <h3 className="font-display text-base font-semibold tracking-tight text-ink">{title}</h3>
          {subtitle && <p className="mt-0.5 text-sm text-ink-muted">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}

export function CardBody({ children, className = '' }) {
  return <div className={`p-5 sm:p-6 ${className}`}>{children}</div>
}
