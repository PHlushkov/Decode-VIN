import type { DecodeVinResultItem } from '@/lib/api/types/nhtsa'

type DecodeResultItemProps = {
  item: DecodeVinResultItem
}

export const DecodeResultItem = ({ item }: DecodeResultItemProps) => (
  <li className="grid gap-1 px-3 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-4">
    <span className="text-sm font-medium">{item.Variable}</span>
    <span className="break-words text-sm text-muted-foreground">
      {item.Value}
    </span>
  </li>
)
