import { z } from 'zod'
import { getJson } from './http'
import type { BookSummary, BookDetails, BookSearchPage } from '../types'

const BASE_URL = 'https://openlibrary.org'
export const SEARCH_PAGE_SIZE = 20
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
  page: number,
  signal?: AbortSignal,
): Promise<BookSearchPage> {
  const params = new URLSearchParams({
    q: query,
    fields: 'key,title,author_name,first_publish_year,cover_i',
    limit: String(SEARCH_PAGE_SIZE),
    page: String(page),
  })
  const data = await getJson(
    `${BASE_URL}/search.json?${params}`,
    SearchResponseSchema,
    signal,
  )
  return {
    books: data.docs.map(toBookSummary),
    page,
    total: data.numFound,
  }
}

const WorkSchema = z.object({
  title: z.string(),
  description: z
    .union([z.string(), z.object({ value: z.string() })])
    .optional(),
  subjects: z.array(z.string()).optional(),
  covers: z.array(z.number()).optional(),
  first_publish_date: z.string().optional(),
  authors: z
    .array(z.object({ author: z.object({ key: z.string() }) }))
    .optional(),
})

const AuthorSchema = z.object({
  name: z.string(),
})

type Work = z.infer<typeof WorkSchema>

function getDescription(description: Work['description']): string | null {
  if (description === undefined) {
    return null
  }
  return typeof description === 'string' ? description : description.value
}

async function getAuthorName(authorKey: string, signal?: AbortSignal) {
  const author = await getJson(
    `${BASE_URL}${authorKey}.json`,
    AuthorSchema,
    signal,
  )
  return author.name
}

export async function getBook(
  key: string,
  signal?: AbortSignal,
): Promise<BookDetails> {
  const work = await getJson(
    `${BASE_URL}/works/${key}.json`,
    WorkSchema,
    signal,
  )
  const authorKeys = (work.authors ?? []).map((item) => item.author.key)
  const authors = await Promise.all(
    authorKeys.map((authorKey) => getAuthorName(authorKey, signal)),
  )
  const coverId = work.covers?.find((id) => id > 0) ?? null

  return {
    key,
    title: work.title,
    description: getDescription(work.description),
    subjects: (work.subjects ?? []).slice(0, 10),
    authors,
    coverId,
    firstPublishDate: work.first_publish_date ?? null,
  }
}

export function coverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M') {
  return `${COVERS_URL}/b/id/${coverId}-${size}.jpg`
}
