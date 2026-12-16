import { useSearchQuery } from '../hooks/useSearchQuery'
import { SearchForm } from '../components/SearchForm'
import { SearchResults } from '../components/SearchResults'

export function SearchPage() {
  const [query, setQuery] = useSearchQuery()

  return (
    <section>
      <h1>Пошук книжок</h1>
      <SearchForm value={query} onChange={setQuery} />
      <SearchResults query={query} />
    </section>
  )
}
