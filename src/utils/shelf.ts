import type { NewShelfItem, ShelfStatus } from '../types'

export const SHELF_STATUSES: ShelfStatus[] = ['want', 'reading', 'read']

export function statusLabel(status: ShelfStatus): string {
  switch (status) {
    case 'want':
      return 'Хочу прочитати'
    case 'reading':
      return 'Читаю'
    case 'read':
      return 'Прочитано'
  }
}

export function withStatus<T extends NewShelfItem>(
  item: T,
  status: ShelfStatus,
): T {
  if (status === 'read') {
    return {
      ...item,
      status,
      finishedAt: item.finishedAt ?? new Date().toISOString(),
    }
  }
  return { ...item, status, finishedAt: null, rating: null }
}
