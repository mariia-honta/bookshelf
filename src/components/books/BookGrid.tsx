import { BookCard } from './BookCard'
import type { BookSummary } from '../../types'

type BookGridProps = {
  books: BookSummary[]
}

export function BookGrid({ books }: BookGridProps) {
  return (
    <ul className="book-grid">
      {books.map((book) => (
        <li key={book.key}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  )
}
