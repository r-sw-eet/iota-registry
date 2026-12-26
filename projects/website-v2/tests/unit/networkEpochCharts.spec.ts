import { mountSuspended } from '@nuxt/test-utils/runtime'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import NetworkEpochCharts from '~/components/NetworkEpochCharts.vue'
import { EPOCH_RANGES, sliceEpochRange } from '~/utils/epochRange'

const epochs = Array.from({ length: 600 }, (_, i) => ({
  epoch: i,
  epochTransactions: i * 10,
  epochGasBurned: i,
  storageFundTotal: i * 2,
}))

// The test DOM has no canvas, so only the drawing component is replaced.
vi.mock('vue-chartjs', () => ({ Line: { name: 'Line', props: ['data', 'options'], template: '<div />' } }))

const mountCharts = () => mountSuspended(NetworkEpochCharts, { props: { epochs } })

describe('sliceEpochRange', () => {
  it.each([['30d', 30], ['2m', 60], ['3m', 90], ['6m', 180], ['9m', 270], ['12m', 365]] as const)(
    '%s keeps the newest %i epochs', (key, count) => {
      const out = sliceEpochRange(epochs, key)
      expect(out).toHaveLength(count)
      expect(out.at(-1)?.epoch).toBe(599)
    })

  it('returns everything when the chain is younger than the range', () => {
    expect(sliceEpochRange(epochs, '24m')).toHaveLength(600)
  })
})

describe('NetworkEpochCharts', () => {
  beforeEach(() => { clearNuxtState('network-epoch-range') })

  it('starts at 30 days', async () => {
    const w = await mountCharts()
    expect(w.findAll('.range-toggle button').map(b => b.text())).toEqual(EPOCH_RANGES.map(r => r.label))
    expect(w.find('button.on').text()).toBe('30D')
    expect(w.text()).toContain('LAST 30 EPOCHS')
  })

  it('applies the chosen range to all three charts', async () => {
    const w = await mountCharts()
    await w.find('button[title="6 months"]').trigger('click')
    const charts = w.findAllComponents({ name: 'Line' })
    expect(charts).toHaveLength(3)
    for (const c of charts) {
      expect(c.props('data').datasets[0].data).toHaveLength(180)
      expect(c.props('data').labels[0]).toBe('E420')
    }
    expect(charts[0]!.props('data').datasets[0].data.at(-1)).toBe(5990)
  })

  it('shows the real epoch count when history is shorter than 24 months', async () => {
    const w = await mountCharts()
    await w.find('button[title="24 months"]').trigger('click')
    expect(w.text()).toContain('LAST 600 EPOCHS')
  })
})
