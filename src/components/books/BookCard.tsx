import { Link } from 'react-router'
import { BookCover } from './BookCover'
import type { BookSummary } from '../../types'

type BookCardProps = {
  book: BookSummary
}

export function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <BookCover coverId={book.coverId} title={book.title} />
      <h2>
        <Link to={`/books/${book.key}`}>{book.title}</Link>
      </h2>
      <p className="book-card-authors">
        {book.authors.length > 0 ? book.authors.join(', ') : 'Автор невідомий'}
      </p>
      {book.firstPublishYear !== null && (
        <span className="badge">{book.firstPublishYear}</span>
      )}
    </article>
  )
}
