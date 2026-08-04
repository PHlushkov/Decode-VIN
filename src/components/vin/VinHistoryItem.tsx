import { Button } from '@/components/ui/button'

type VinHistoryItemProps = {
  vin: string
  isActive: boolean
  onSelect: (vin: string) => void
}

export const VinHistoryItem = ({
  vin,
  isActive,
  onSelect,
}: VinHistoryItemProps) => (
  <li>
    <Button
      type="button"
      variant={isActive ? 'secondary' : 'outline'}
      className="w-full justify-start font-mono"
      onClick={() => onSelect(vin)}
    >
      {vin}
    </Button>
  </li>
)
