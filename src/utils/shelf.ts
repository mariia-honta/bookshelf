import type { ShelfItem, ShelfStatus } from '../types'

export function withStatus(item: ShelfItem, status: ShelfStatus): ShelfItem {
  if (status === 'read') {
    return {
      ...item,
      status,
      finishedAt: item.finishedAt ?? new Date().toISOString(),
    }
  }
  return { ...item, status, finishedAt: null }
}
