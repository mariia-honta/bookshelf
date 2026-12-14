import { queryOptions } from '@tanstack/react-query'
import { searchBooks, getBook } from '../api/openLibrary'

export function searchBooksQuery(query: string) {
  return queryOptions({
    queryKey: ['books', 'search', query],
    queryFn: ({ signal }) => searchBooks(query, signal),
    enabled: query.length >= 2,
  })
}

export function bookQuery(key: string) {
  return queryOptions({
    queryKey: ['books', 'detail', key],
    queryFn: ({ signal }) => getBook(key, signal),
  })
}
