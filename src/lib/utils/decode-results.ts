import type { DecodeVinResultItem } from '@/lib/api/types/nhtsa'

export const hasFilledValue = (item: DecodeVinResultItem) =>
  typeof item.Value === 'string' && item.Value.trim().length > 0

export const getFilledDecodeResults = (results: DecodeVinResultItem[]) =>
  results.filter(hasFilledValue)
