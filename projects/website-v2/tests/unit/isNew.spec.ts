import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import NewBadge from '~/components/NewBadge.vue'
import { isNew, isNewTeam } from '~/utils/isNew'

const now = Date.parse('2026-12-26T12:00:00Z')

describe('isNew', () => {
  it.each([
    ['found today', '2026-12-26', true],
    ['found 29 days ago', '2026-11-27T12:00:00Z', true],
    ['found exactly 30 days ago', '2026-11-26T12:00:00Z', false],
    ['found in April', '2026-04-25', false],
    ['a date in the future', '2027-01-01', false],
    ['a broken date', 'soon', false],
    ['no date', null, false],
    ['no field at all', undefined, false],
  ])('%s', (_name, foundAt, expected) => {
    expect(isNew(foundAt, now)).toBe(expected)
  })
})

describe('isNewTeam', () => {
  const fresh = { addedAt: '2026-12-26' }

  it('is true when every project is new', () => {
    expect(isNewTeam([fresh, fresh], now)).toBe(true)
  })

  it('is false for a known team with one new project', () => {
    expect(isNewTeam([fresh, { addedAt: null }], now)).toBe(false)
  })

  it('is false without projects', () => {
    expect(isNewTeam([], now)).toBe(false)
  })
})

describe('NewBadge', () => {
  it('says New and explains it on hover', async () => {
    const w = await mountSuspended(NewBadge)
    expect(w.text()).toBe('New')
    expect(w.attributes('title')).toBe('Found in the last 30 days')
  })
})
