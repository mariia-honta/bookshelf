import { z } from 'zod'
import { getJson, HttpError, sendJson } from './http'
import type { Review } from '../types'
import type { ReviewFormValues } from '../schemas/reviewForm'

const BASE_URL = import.meta.env.VITE_MOCKAPI_URL

const ReviewSchema = z.object({
  id: z.string(),
  workKey: z.string(),
  name: z.string(),
  rating: z.number().int().min(1).max(5),
  text: z.string(),
  createdAt: z.string(),
})

export async function getReviews(
  workKey: string,
  signal?: AbortSignal,
): Promise<Review[]> {
  const params = new URLSearchParams({ workKey })
  try {
    return await getJson(
      `${BASE_URL}/reviews?${params}`,
      z.array(ReviewSchema),
      signal,
    )
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return []
    }
    throw error
  }
}

export function addReview(
  workKey: string,
  values: ReviewFormValues,
): Promise<Review> {
  return sendJson(
    `${BASE_URL}/reviews`,
    'POST',
    { ...values, workKey, createdAt: new Date().toISOString() },
    ReviewSchema,
  )
}
