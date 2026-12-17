import { useAtom } from 'jotai'
import { useUser } from '../auth/session'
import { DEFAULT_GOAL, readingGoalsAtom } from '../atoms/goal'

export function useReadingGoal() {
  const userId = useUser()?.login ?? null
  const [goals, setGoals] = useAtom(readingGoalsAtom)
  const goal = userId === null ? DEFAULT_GOAL : (goals[userId] ?? DEFAULT_GOAL)

  function setGoal(value: number) {
    if (userId === null) {
      return
    }
    setGoals((prev) => ({ ...prev, [userId]: value }))
  }

  return [goal, setGoal] as const
}
