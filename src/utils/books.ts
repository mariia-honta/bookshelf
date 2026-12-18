import type { BookSummary } from '../types'

export function uniqueBooks(books: BookSummary[]): BookSummary[] {
  const seen = new Set<string>()
  return books.filter((book) => {
    if (seen.has(book.key)) {
      return false
    }
    seen.add(book.key)
    return true
  })
}
