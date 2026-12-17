import { useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { readingGoalAtom } from '../atoms/goal'
import { shelfQuery } from '../queries/shelf'
import { countReadInYear } from '../utils/progress'

export function useReadingProgress() {
  const goal = useAtomValue(readingGoalAtom)
  const readThisYear = useQuery({
    ...shelfQuery(),
    select: (items) => countReadInYear(items, new Date().getFullYear()),
  })

  return { goal, read: readThisYear.data }
}