import { useSearchParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { searchBooksQuery } from '../queries/books'
import { BookCard } from '../components/BookCard'
import { EmptyMessage, ErrorMessage, Loading } from '../components/QueryStatus'

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const debouncedQuery = useDebouncedValue(query.trim())
  const books = useQuery(searchBooksQuery(debouncedQuery))

  function handleChange(value: string) {
    setSearchParams(value === '' ? {} : { q: value }, { replace: true })
  }

  return (
    <section>
      <h1>Пошук книжок</h1>
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="search">Назва або автор</label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(event) => handleChange(event.target.value)}
          placeholder="Наприклад, Кобзар або Шевченко"
        />
      </form>

      {debouncedQuery.length < 2 ? (
        <EmptyMessage text="Введіть щонайменше 2 символи, щоб почати пошук." />
      ) : books.isPending ? (
        <Loading text="Шукаємо книжки…" />
      ) : books.isError ? (
        <ErrorMessage
          text="Не вдалося знайти книжки."
          onRetry={() => books.refetch()}
        />
      ) : books.data.length === 0 ? (
        <EmptyMessage text="Нічого не знайдено. Спробуйте інший запит." />
      ) : (
        <ul className="book-grid">
          {books.data.map((book) => (
            <li key={book.key}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
