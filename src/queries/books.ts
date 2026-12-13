import { queryOptions } from '@tanstack/react-query'
import { searchBooks } from '../api/openLibrary'

export function searchBooksQuery(query: string) {
  return queryOptions({
    queryKey: ['books', 'search', query],
    queryFn: ({ signal }) => searchBooks(query, signal),
    enabled: query.length >= 2,
  })
}
