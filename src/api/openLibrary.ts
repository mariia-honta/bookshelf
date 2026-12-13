import { z } from 'zod'
import { getJson } from './http'
import type { BookSummary } from '../types'

const BASE_URL = 'https://openlibrary.org'
const COVERS_URL = 'https://covers.openlibrary.org'

const SearchDocSchema = z.object({
  key: z.string(),
  title: z.string(),
  author_name: z.array(z.string()).optional(),
  first_publish_year: z.number().optional(),
  cover_i: z.number().optional(),
})

const SearchResponseSchema = z.object({
  numFound: z.number(),
  docs: z.array(SearchDocSchema),
})

type SearchDoc = z.infer<typeof SearchDocSchema>

function toBookSummary(doc: SearchDoc): BookSummary {
  return {
    key: doc.key.replace('/works/', ''),
    title: doc.title,
    authors: doc.author_name ?? [],
    firstPublishYear: doc.first_publish_year ?? null,
    coverId: doc.cover_i ?? null,
  }
}

export async function searchBooks(
  query: string,
  signal?: AbortSignal,
): Promise<BookSummary[]> {
  const params = new URLSearchParams({
    q: query,
    fields: 'key,title,author_name,first_publish_year,cover_i',
    limit: '20',
  })
  const data = await getJson(
    `${BASE_URL}/search.json?${params}`,
    SearchResponseSchema,
    signal,
  )
  return data.docs.map(toBookSummary)
}

export function coverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M') {
  return `${COVERS_URL}/b/id/${coverId}-${size}.jpg`
}
