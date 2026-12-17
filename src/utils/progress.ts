import type { ShelfItem } from '../types'

export function countReadInYear(items: ShelfItem[], year: number): number {
  return items.filter(
    (item) =>
      item.status === 'read' &&
      item.finishedAt !== null &&
      new Date(item.finishedAt).getFullYear() === year,
  ).length
}
