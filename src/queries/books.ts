import { queryOptions, infiniteQueryOptions } from '@tanstack/react-query'
import { searchBooks, getBook, SEARCH_PAGE_SIZE } from '../api/openLibrary'

export function searchBooksQuery(query: string) {
  return queryOptions({
    queryKey: ['books', 'search', query],
    queryFn: async ({ signal }) => {
      const firstPage = await searchBooks(query, 1, signal)
      return firstPage.books
    },
    enabled: query.length >= 2,
  })
}

export function searchBooksInfiniteQuery(query: string) {
  return infiniteQueryOptions({
    queryKey: ['books', 'search-pages', query],
    queryFn: ({ pageParam, signal }) => searchBooks(query, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page * SEARCH_PAGE_SIZE < lastPage.total
        ? lastPage.page + 1
        : undefined,
    enabled: query.length >= 2,
  })
}

export function bookQuery(key: string) {
  return queryOptions({
    queryKey: ['books', 'detail', key],
    queryFn: ({ signal }) => getBook(key, signal),
  })
}
