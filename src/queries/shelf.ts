import {
  queryOptions,
  skipToken,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  addToShelf,
  getShelf,
  removeFromShelf,
  updateShelfItem,
} from '../api/mockApi'
import { useUser } from '../auth/session'

export function shelfQuery(userId: string | null) {
  return queryOptions({
    queryKey: ['shelf', userId],
    queryFn:
      userId === null ? skipToken : ({ signal }) => getShelf(userId, signal),
  })
}

export function useShelf() {
  const userId = useUser()?.login ?? null
  return useQuery(shelfQuery(userId))
}

export function useShelfItem(workKey: string) {
  const userId = useUser()?.login ?? null
  return useQuery({
    ...shelfQuery(userId),
    select: (items) => items.find((item) => item.workKey === workKey) ?? null,
  })
}

function useInvalidateShelf() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: ['shelf'] })
}

export function useAddToShelf() {
  const invalidateShelf = useInvalidateShelf()
  return useMutation({
    mutationFn: addToShelf,
    onSuccess: invalidateShelf,
  })
}

export function useUpdateShelfItem() {
  const invalidateShelf = useInvalidateShelf()
  return useMutation({
    mutationFn: updateShelfItem,
    onSuccess: invalidateShelf,
  })
}

export function useRemoveFromShelf() {
  const invalidateShelf = useInvalidateShelf()
  return useMutation({
    mutationFn: removeFromShelf,
    onSuccess: invalidateShelf,
  })
}
