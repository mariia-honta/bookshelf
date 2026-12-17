import { atomWithStorage } from 'jotai/utils'

export const DEFAULT_GOAL = 12

export const readingGoalsAtom = atomWithStorage<Record<string, number>>(
  'readingGoals',
  {},
  undefined,
  { getOnInit: true },
)
