import { Icon } from '../ui/Icon.jsx'
import { Card, CardHeader, CardBody } from '../ui/Card.jsx'

const CARDS = [
  {
    title: 'Blocks are scarce space',
    body: 'Each block holds roughly 4 million weight units (~1–4 MB depending on transaction mix). When demand exceeds that, transactions compete on fee rate.',
  },
  {
    title: 'Fee rate, not fee total',
    body: 'Miners prioritize by sat/vByte — fee divided by size — not the raw fee amount. A small, efficient transaction can outbid a larger one paying the same total fee.',
  },
  {
    title: 'RBF and CPFP',
    body: 'Replace-By-Fee lets you rebroadcast a stuck transaction with a higher fee. Child-Pays-For-Parent lets a new transaction speed up an unconfirmed parent it depends on.',
  },
  {
    title: 'The mempool is local',
    body: 'There is no single global mempool — every node keeps its own view based on policy and connectivity, which is why fee estimates vary slightly between tools.',
  },
]

export function FeeMarketCard() {
  return (
    <Card>
      <CardHeader icon={<Icon name="TrendingUp" size={16} />} title="Fee Market" subtitle="How block space gets priced when blocks are full." />
      <CardBody>
        <div className="grid gap-3 sm:grid-cols-2">
          {CARDS.map((c) => (
            <div key={c.title} className="rounded-lg border border-base-border bg-base p-4">
              <p className="text-sm font-medium text-ink">{c.title}</p>
              <p className="mt-1.5 text-sm text-ink-muted">{c.body}</p>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  )
}
