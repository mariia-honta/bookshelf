export type BookSummary = {
  key: string
  title: string
  authors: string[]
  firstPublishYear: number | null
  coverId: number | null
}

export type BookDetails = {
  key: string
  title: string
  description: string | null
  subjects: string[]
  authors: string[]
  coverId: number | null
  firstPublishDate: string | null
}

export type Review = {
  id: string
  workKey: string
  name: string
  rating: number
  text: string
  createdAt: string
}

export type ShelfStatus = 'want' | 'reading' | 'read'

export type ShelfItem = {
  id: string
  userId: string
  workKey: string
  title: string
  authorName: string
  coverId: number | null
  status: ShelfStatus
  rating: number | null
  addedAt: string
  finishedAt: string | null
}

export type NewShelfItem = Omit<ShelfItem, 'id'>

export type BookSearchPage = {
  books: BookSummary[]
  page: number
  total: number
}
