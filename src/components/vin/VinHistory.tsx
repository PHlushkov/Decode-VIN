import { SectionTitle } from '@/components/shared/SectionTitle'
import { VinHistoryItem } from '@/components/vin/VinHistoryItem'

type VinHistoryProps = {
  items: string[]
  activeVin?: string | null
  onSelect: (vin: string) => void
}

export const VinHistory = ({ items, activeVin, onSelect }: VinHistoryProps) => {
  if (items.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby="vin-history-heading"
      className="flex flex-col gap-3"
    >
      <SectionTitle id="vin-history-heading">Recent searches</SectionTitle>
      <ul className="flex flex-col gap-2">
        {items.map((vin) => (
          <VinHistoryItem
            key={vin}
            vin={vin}
            isActive={vin === activeVin}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  )
}
