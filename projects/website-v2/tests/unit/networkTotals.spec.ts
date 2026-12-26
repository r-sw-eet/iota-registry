import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import NetworkTotals from '~/components/NetworkTotals.vue'
import { fmtIota, fmtNum } from '~/utils/format'

const epochs = [
  { epochTransactions: 1000, epochGasBurned: 10, storageFundTotal: 500 },
  { epochTransactions: 2500, epochGasBurned: 15, storageFundTotal: 700 },
]

describe('NetworkTotals', () => {
  it('labels the section and sums all epochs, but takes the newest storage fund', async () => {
    const w = await mountSuspended(NetworkTotals, { props: { epochs } })
    expect(w.find('h2').text()).toBe('Total')
    expect(w.findAll('.vl').map(v => v.text())).toEqual([fmtNum(3500), fmtIota(25), fmtIota(700)])
    expect(w.text()).toContain('across 2 epochs')
  })

  it('shows zeros before any data arrives', async () => {
    const w = await mountSuspended(NetworkTotals, { props: { epochs: [] } })
    expect(w.findAll('.vl').map(v => v.text())).toEqual([fmtNum(0), fmtIota(0), fmtIota(0)])
  })
})
