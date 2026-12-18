import { useQuery } from '@tanstack/react-query'
import { searchBooksQuery } from '../../queries/books'
import { BookGrid } from '../books/BookGrid'
import { BookGridSkeleton } from '../books/BookGridSkeleton'
import { EmptyMessage, ErrorMessage } from '../ui/QueryStatus'

const RECOMMENDED_COUNT = 10

type RecommendedGridProps = {
  query: string
}

export function RecommendedGrid({ query }: RecommendedGridProps) {
  const books = useQuery(searchBooksQuery(query))

  if (books.isPending) {
    return <BookGridSkeleton text="Завантажуємо добірку…" />
  }
  if (books.isError) {
    return (
      <ErrorMessage
        text="Не вдалося завантажити добірку."
        onRetry={() => books.refetch()}
      />
    )
  }
  if (books.data.length === 0) {
    return <EmptyMessage text="У цій добірці поки немає книжок." />
  }
  return <BookGrid books={books.data.slice(0, RECOMMENDED_COUNT)} />
}
