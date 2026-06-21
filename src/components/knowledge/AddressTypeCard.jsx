import { Icon } from '../ui/Icon.jsx'
import { Card, CardHeader, CardBody } from '../ui/Card.jsx'

const TYPES = [
  {
    name: 'P2PKH',
    full: 'Pay to Public Key Hash',
    prefix: '1...',
    summary: 'The original address format. Spends to a hash of a public key, verified with a basic signature script.',
  },
  {
    name: 'P2SH',
    full: 'Pay to Script Hash',
    prefix: '3...',
    summary: 'Spends to a hash of an arbitrary script — most commonly used to wrap SegWit or multisig for backward compatibility.',
  },
  {
    name: 'P2WPKH',
    full: 'Pay to Witness Public Key Hash',
    prefix: 'bc1q...',
    summary: 'Native SegWit (BIP141/173). Moves the signature into the witness, shrinking transaction size and fees.',
  },
  {
    name: 'P2TR',
    full: 'Pay to Taproot',
    prefix: 'bc1p...',
    summary: 'Taproot (BIP340–342). Key-path spends look identical to script-path spends, improving privacy and enabling Schnorr signatures.',
  },
]

export function AddressTypeCard() {
  return (
    <Card>
      <CardHeader icon={<Icon name="KeyRound" size={16} />} title="Address Types" subtitle="Four script types, four eras of the protocol." />
      <CardBody>
        <div className="space-y-3">
          {TYPES.map((t) => (
            <div key={t.name} className="rounded-lg border border-base-border bg-base p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-sm font-semibold text-ink">{t.name}</span>
                <span className="numeric text-xs text-amber">{t.prefix}</span>
              </div>
              <p className="text-xs text-ink-faint">{t.full}</p>
              <p className="mt-1.5 text-sm text-ink-muted">{t.summary}</p>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  )
}
