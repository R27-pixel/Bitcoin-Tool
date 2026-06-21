import { Icon } from '../ui/Icon.jsx'

export function Footer() {
  return (
    <footer className="border-t border-base-border px-5 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber text-base font-display text-sm font-bold">₿</span>
            <span className="font-display text-sm font-semibold text-ink">Bitcoin Toolbox</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-ink-muted">
            A precision toolbox for Bitcoin users, developers, and miners. Computed entirely
            in your browser — nothing you enter ever leaves this page.
          </p>
        </div>

        <div className="text-sm">
          <p className="font-medium text-ink">Raunak Kumar</p>
          <a href="mailto:raunakumar.27@gmail.com" className="mt-1.5 flex items-center gap-1.5 text-ink-muted transition-colors hover:text-amber">
            <Icon name="ExternalLink" size={13} />
            raunakumar.27@gmail.com
          </a>
          <a
            href="https://github.com/r27-pixel"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 flex items-center gap-1.5 text-ink-muted transition-colors hover:text-amber"
          >
            <Icon name="ExternalLink" size={13} />
            github.com/r27-pixel
          </a>
        </div>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 w-fit items-center gap-2 self-start rounded-lg border border-base-border bg-base-panel px-4 text-sm font-medium text-ink-muted transition-colors hover:border-amber/40 hover:text-ink"
        >
          Built for Digital Heroes
        </a>
      </div>

      <p className="mx-auto mt-8 max-w-6xl border-t border-base-border pt-6 text-xs text-ink-faint">
        © {new Date().getFullYear()} Bitcoin Toolbox. All calculations are estimates for
        informational purposes — not financial advice.
      </p>
    </footer>
  )
}
