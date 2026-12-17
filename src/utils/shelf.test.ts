import { describe, expect, it } from 'vitest'
import type { NewShelfItem } from '../types'
import { statusLabel, withStatus } from './shelf'

const book: NewShelfItem = {
  userId: 'mariia',
  workKey: 'OL1W',
  title: 'Книжка',
  authorName: 'Автор',
  coverId: null,
  status: 'want',
  rating: null,
  addedAt: '2026-01-01T00:00:00.000Z',
  finishedAt: null,
}

describe('statusLabel', () => {
  it('повертає українську назву для кожного статусу', () => {
    expect(statusLabel('want')).toBe('Хочу прочитати')
    expect(statusLabel('reading')).toBe('Читаю')
    expect(statusLabel('read')).toBe('Прочитано')
  })
})

describe('withStatus', () => {
  it('для «Прочитано» ставить дату завершення', () => {
    const result = withStatus(book, 'read')

    expect(result.status).toBe('read')
    expect(result.finishedAt).not.toBeNull()
  })

  it('не змінює вже наявну дату завершення', () => {
    const finished = { ...book, finishedAt: '2026-05-01T00:00:00.000Z' }

    expect(withStatus(finished, 'read').finishedAt).toBe(
      '2026-05-01T00:00:00.000Z',
    )
  })

  it('для інших статусів скидає дату завершення й оцінку', () => {
    const read: NewShelfItem = {
      ...book,
      status: 'read',
      rating: 5,
      finishedAt: '2026-05-01T00:00:00.000Z',
    }

    const result = withStatus(read, 'reading')

    expect(result.status).toBe('reading')
    expect(result.finishedAt).toBeNull()
    expect(result.rating).toBeNull()
  })

  it('не змінює початковий об’єкт', () => {
    withStatus(book, 'read')

    expect(book.status).toBe('want')
    expect(book.finishedAt).toBeNull()
  })
})
