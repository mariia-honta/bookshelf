import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { bookQuery } from '../queries/books'
import { HttpError } from '../api/http'
import { BookInfo } from '../components/books/BookInfo'
import { ErrorMessage, Loading } from '../components/ui/QueryStatus'
import { BookReviews } from '../components/reviews/BookReviews'
import { ShelfControls } from '../components/shelf/ShelfControls'
import { SignInToAdd } from '../components/shelf/SignInToAdd'
import { useUser } from '../auth/session'
import { PageTitle } from '../components/ui/PageTitle'

export function BookPage() {
  const { key = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const user = useUser()
  const book = useQuery(bookQuery(key))

  function goBack() {
    if (location.key === 'default') {
      navigate('/')
    } else {
      navigate(-1)
    }
  }

  return (
    <section>
      <button
        type="button"
        className="button button-ghost back"
        onClick={goBack}
      >
        <span aria-hidden="true">&larr;</span> Назад
      </button>

      {book.isPending ? (
        <>
          <PageTitle title="Книжка" />
          <Loading text="Завантажуємо книжку…" />
        </>
      ) : book.isError ? (
        book.error instanceof HttpError && book.error.status === 404 ? (
          <>
            <PageTitle title="Книжку не знайдено" />
            <h1>Книжку не знайдено</h1>
            <p>
              Такої книжки немає. <Link to="/">Повернутися до пошуку</Link>
            </p>
          </>
        ) : (
          <>
            <PageTitle title="Помилка" />
            <h1>Не вдалося завантажити книжку</h1>
            <ErrorMessage
              text="Перевірте з’єднання й спробуйте ще раз."
              onRetry={() => book.refetch()}
            />
          </>
        )
      ) : (
        <>
          <PageTitle title={book.data.title} />
          <BookInfo book={book.data} />
          {user ? <ShelfControls book={book.data} /> : <SignInToAdd />}
          <BookReviews workKey={key} />
        </>
      )}
    </section>
  )
}
