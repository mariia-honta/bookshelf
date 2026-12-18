import { Link, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { bookQuery } from '../queries/books'
import { HttpError } from '../api/http'
import { BookInfo } from '../components/books/BookInfo'
import { ErrorMessage, Loading } from '../components/ui/QueryStatus'
import { BookReviews } from '../components/reviews/BookReviews'
import { ShelfControls } from '../components/shelf/ShelfControls'
import { SignInToAdd } from '../components/shelf/SignInToAdd'
import { useUser } from '../auth/session'

export function BookPage() {
  const { key = '' } = useParams()
  const navigate = useNavigate()
  const user = useUser()
  const book = useQuery(bookQuery(key))

  return (
    <section>
      <button
        type="button"
        className="button button-ghost back"
        onClick={() => navigate(-1)}
      >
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
          {user ? <ShelfControls book={book.data} /> : <SignInToAdd />}
          <BookReviews workKey={key} />
        </>
      )}
    </section>
  )
}
