import { useSearchQuery } from '../hooks/useSearchQuery'
import { SearchForm } from '../components/search/SearchForm'
import { SearchResults } from '../components/search/SearchResults'

export function SearchPage() {
  const [query, setQuery] = useSearchQuery()

  return (
    <section>
      <header className="page-intro">
        <h1>Пошук книжок</h1>
        <p>Знайдіть книжку й додайте її на свою полицю.</p>
      </header>
      <SearchForm value={query} onChange={setQuery} />
      <SearchResults query={query} />
    </section>
  )
}
