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
