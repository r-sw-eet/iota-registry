export type EpochRangeKey = '30d' | '2m' | '3m' | '6m' | '9m' | '12m' | '24m'

// One IOTA epoch lasts 24 hours, so epochs and days are the same count.
export const EPOCH_RANGES: { key: EpochRangeKey; label: string; title: string; epochs: number }[] = [
  { key: '30d', label: '30D', title: '30 days', epochs: 30 },
  { key: '2m', label: '2M', title: '2 months', epochs: 60 },
  { key: '3m', label: '3M', title: '3 months', epochs: 90 },
  { key: '6m', label: '6M', title: '6 months', epochs: 180 },
  { key: '9m', label: '9M', title: '9 months', epochs: 270 },
  { key: '12m', label: '12M', title: '12 months', epochs: 365 },
  { key: '24m', label: '24M', title: '24 months', epochs: 730 },
]

export function sliceEpochRange<T>(list: T[], key: EpochRangeKey): T[] {
  const range = EPOCH_RANGES.find(r => r.key === key) ?? EPOCH_RANGES[0]!
  return list.slice(-range.epochs)
}
