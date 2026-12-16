import {
  queryOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'
import { getReviews, addReview } from '../api/mockApi'
import type { ReviewFormValues } from '../schemas/reviewForm'

export function reviewsQuery(workKey: string) {
  return queryOptions({
    queryKey: ['reviews', workKey],
    queryFn: ({ signal }) => getReviews(workKey, signal),
  })
}

export function useAddReview(workKey: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: ReviewFormValues) => addReview(workKey, values),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['reviews', workKey] }),
  })
}
