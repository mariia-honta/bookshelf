import { useInfiniteQuery } from '@tanstack/react-query'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { searchBooksInfiniteQuery } from '../../queries/books'
import { uniqueBooks } from '../../utils/books'
import { BookGrid } from '../books/BookGrid'
import { BookGridSkeleton } from '../books/BookGridSkeleton'
import { EmptyMessage, ErrorMessage } from '../ui/QueryStatus'
import { RecommendedBooks } from './RecommendedBooks'
import { LoadMore } from './LoadMore'

type SearchResultsProps = {
  query: string
}

export function SearchResults({ query }: SearchResultsProps) {
  const debouncedQuery = useDebouncedValue(query.trim())
  const search = useInfiniteQuery(searchBooksInfiniteQuery(debouncedQuery))

  if (debouncedQuery.length < 2) {
    return (
      <>
        {debouncedQuery.length === 1 && (
          <EmptyMessage text="Введіть щонайменше 2 символи, щоб почати пошук." />
        )}
        <RecommendedBooks />
      </>
    )
  }
  if (search.isPending) {
    return <BookGridSkeleton text="Шукаємо книжки…" />
  }
  if (search.isError) {
    return (
      <ErrorMessage
        text="Не вдалося знайти книжки."
        onRetry={() => search.refetch()}
      />
    )
  }

  const books = uniqueBooks(search.data.pages.flatMap((page) => page.books))
  if (books.length === 0) {
    return <EmptyMessage text="Нічого не знайдено. Спробуйте інший запит." />
  }

  const total = search.data.pages[0].total
  return (
    <>
      <BookGrid books={books} />
      <LoadMore
        shown={books.length}
        total={total}
        hasMore={search.hasNextPage}
        isLoading={search.isFetchingNextPage}
        hasError={search.isFetchNextPageError}
        onLoadMore={() => search.fetchNextPage()}
      />
    </>
  )
}
