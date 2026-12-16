import { BookCover } from './BookCover'
import type { BookDetails } from '../../types'

type BookInfoProps = {
  book: BookDetails
}

export function BookInfo({ book }: BookInfoProps) {
  return (
    <article className="book-info">
      <BookCover coverId={book.coverId} title={book.title} size="L" />
      <div>
        <h1>{book.title}</h1>
        <p className="book-authors">
          {book.authors.length > 0
            ? book.authors.join(', ')
            : 'Автор невідомий'}
        </p>
        {book.firstPublishDate !== null && (
          <p>Перша публікація: {book.firstPublishDate}</p>
        )}
        {book.description !== null && (
          <p className="book-description">{book.description}</p>
        )}
        {book.subjects.length > 0 && (
          <ul className="subjects" aria-label="Теми">
            {book.subjects.map((subject) => (
              <li key={subject}>{subject}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
