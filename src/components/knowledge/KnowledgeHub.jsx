import { motion } from 'framer-motion'
import { FactCard } from './FactCard.jsx'
import { AddressTypeCard } from './AddressTypeCard.jsx'
import { FeeMarketCard } from './FeeMarketCard.jsx'

export function KnowledgeHub() {
  return (
    <section id="knowledge" className="px-5 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Knowledge Hub</h2>
          <p className="mt-1.5 text-sm text-ink-muted">The context behind the numbers the calculators produce.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4 }}>
            <FactCard />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4, delay: 0.05 }}>
            <AddressTypeCard />
          </motion.div>
          <motion.div className="lg:col-span-2" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4, delay: 0.1 }}>
            <FeeMarketCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
