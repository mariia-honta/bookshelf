import { useQuery } from '@tanstack/react-query'
import { useDebouncedValue } from '../../hooks/useDebouncedValue'
import { searchBooksQuery } from '../../queries/books'
import { BookGrid } from '../books/BookGrid'
import { BookGridSkeleton } from '../books/BookGridSkeleton'
import { EmptyMessage, ErrorMessage } from '../ui/QueryStatus'
import { RecommendedBooks } from './RecommendedBooks'

type SearchResultsProps = {
  query: string
}

export function SearchResults({ query }: SearchResultsProps) {
  const debouncedQuery = useDebouncedValue(query.trim())
  const books = useQuery(searchBooksQuery(debouncedQuery))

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
  if (books.isPending) {
    return <BookGridSkeleton text="Шукаємо книжки…" />
  }
  if (books.isError) {
    return (
      <ErrorMessage
        text="Не вдалося знайти книжки."
        onRetry={() => books.refetch()}
      />
    )
  }
  if (books.data.length === 0) {
    return <EmptyMessage text="Нічого не знайдено. Спробуйте інший запит." />
  }
  return <BookGrid books={books.data} />
}
