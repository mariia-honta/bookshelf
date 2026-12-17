import { describe, expect, it } from 'vitest'
import type { ShelfItem } from '../types'
import { countReadInYear } from './progress'

function makeItem(overrides: Partial<ShelfItem>): ShelfItem {
  return {
    id: '1',
    userId: 'mariia',
    workKey: 'OL1W',
    title: 'Книжка',
    authorName: 'Автор',
    coverId: null,
    status: 'want',
    rating: null,
    addedAt: '2026-01-01T00:00:00.000Z',
    finishedAt: null,
    ...overrides,
  }
}

describe('countReadInYear', () => {
  it('рахує лише прочитані книжки за вказаний рік', () => {
    const items = [
      makeItem({ status: 'read', finishedAt: '2026-03-10T12:00:00.000Z' }),
      makeItem({ status: 'read', finishedAt: '2026-11-01T12:00:00.000Z' }),
      makeItem({ status: 'read', finishedAt: '2025-06-01T12:00:00.000Z' }),
      makeItem({ status: 'reading' }),
      makeItem({ status: 'want' }),
    ]
    expect(countReadInYear(items, 2026)).toBe(2)
  })

  it('повертає 0 для порожньої полиці', () => {
    expect(countReadInYear([], 2026)).toBe(0)
  })
})
