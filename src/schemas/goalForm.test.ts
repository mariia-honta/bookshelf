import { describe, expect, it } from 'vitest'
import { GoalFormSchema } from './goalForm'

describe('GoalFormSchema', () => {
  it('приймає ціле число від 1 до 365', () => {
    expect(GoalFormSchema.safeParse({ goal: 20 }).success).toBe(true)
  })

  it.each([
    [0, 'Ціль — щонайменше 1 книжка'],
    [400, 'Ціль — не більше 365 книжок'],
    [2.5, 'Ціль має бути цілим числом'],
    [Number.NaN, 'Введіть число'],
  ])('для %s показує «%s»', (goal, message) => {
    const result = GoalFormSchema.safeParse({ goal })

    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(message)
  })
})
