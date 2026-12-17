import { atomWithStorage } from 'jotai/utils'

export const readingGoalAtom = atomWithStorage<number>(
  'readingGoal',
  12,
  undefined,
  { getOnInit: true },
)
