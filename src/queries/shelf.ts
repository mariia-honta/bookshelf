import {
  queryOptions,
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

export function shelfQuery() {
  return queryOptions({
    queryKey: ['shelf'],
    queryFn: ({ signal }) => getShelf(signal),
  })
}

export function useShelfItem(workKey: string) {
  return useQuery({
    ...shelfQuery(),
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
