import { useSearchParams } from 'react-router'

export function useSearchQuery() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  function setQuery(value: string) {
    setSearchParams(value === '' ? {} : { q: value }, { replace: true })
  }

  return [query, setQuery] as const
}
