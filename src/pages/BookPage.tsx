import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { bookQuery } from '../queries/books'
import { HttpError } from '../api/http'
import { BookInfo } from '../components/BookInfo'
import { ErrorMessage, Loading } from '../components/QueryStatus'
import { BookReviews } from '../components/BookReviews'
import { ShelfControls } from '../components/ShelfControls'

export function BookPage() {
  const { key = '' } = useParams()
  const navigate = useNavigate()
  const book = useQuery(bookQuery(key))

  return (
    <section>
      <button type="button" className="back" onClick={() => navigate(-1)}>
        <span aria-hidden="true">&larr;</span> Назад
      </button>

      {book.isPending ? (
        <Loading text="Завантажуємо книжку…" />
      ) : book.isError ? (
        book.error instanceof HttpError && book.error.status === 404 ? (
          <p>
            Книжку не знайдено. <Link to="/">Повернутися до пошуку</Link>
          </p>
        ) : (
          <ErrorMessage
            text="Не вдалося завантажити книжку."
            onRetry={() => book.refetch()}
          />
        )
      ) : (
        <>
          <BookInfo book={book.data} />
          <ShelfControls book={book.data} />
          <BookReviews workKey={key} />
        </>
      )}
    </section>
  )
}
