import { queryOptions } from '@tanstack/react-query'
import { getReviews } from '../api/mockApi'

export function reviewsQuery(workKey: string) {
  return queryOptions({
    queryKey: ['reviews', workKey],
    queryFn: ({ signal }) => getReviews(workKey, signal),
  })
}
