import { useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { useUser } from '../auth/session'
import { readingGoalAtom } from '../atoms/goal'
import { shelfQuery } from '../queries/shelf'
import { countReadInYear } from '../utils/progress'

export function useReadingProgress() {
  const year = new Date().getFullYear()
  const goal = useAtomValue(readingGoalAtom)
  const userId = useUser()?.login ?? null
  const readThisYear = useQuery({
    ...shelfQuery(userId),
    select: (items) => countReadInYear(items, year),
  })

  return { year, goal, read: readThisYear.data }
}
