import { Icon } from '../ui/Icon.jsx'
import { Card, CardHeader, CardBody } from '../ui/Card.jsx'
import { useLiveData } from '../../context/LiveDataContext.jsx'

export function FactCard() {
  const { blockHeight } = useLiveData()
  const epoch = Math.floor(blockHeight / 210000)
  const currentReward = 50 / Math.pow(2, epoch)

  const facts = [
    { label: '1 BTC equals', value: '100,000,000 sats', icon: 'Sparkles' },
    { label: 'Genesis block', value: 'January 3, 2009', icon: 'Hourglass' },
    { label: 'Current block reward', value: `${currentReward.toFixed(4).replace(/\.?0+$/, '')} BTC`, icon: 'Bitcoin' },
    { label: 'Average block time', value: '~10 minutes', icon: 'TrendingUp' },
    { label: 'Maximum supply', value: '21,000,000 BTC', icon: 'ShieldCheck' },
    { label: 'Halving interval', value: 'Every 210,000 blocks', icon: 'Cpu' },
  ]

  return (
    <Card>
      <CardHeader icon={<Icon name="Sparkles" size={16} />} title="Bitcoin Facts" subtitle="The constants that don't change with the market." />
      <CardBody>
        <div className="grid gap-3 sm:grid-cols-2">
          {facts.map((fact) => (
            <div key={fact.label} className="flex items-center gap-3 rounded-lg border border-base-border bg-base p-3.5">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-amber/10 text-amber">
                <Icon name={fact.icon} size={14} />
              </div>
              <div>
                <p className="text-[11px] text-ink-faint">{fact.label}</p>
                <p className="numeric text-sm text-ink">{fact.value}</p>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  )
}
