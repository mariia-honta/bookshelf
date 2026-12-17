import { z } from 'zod'

export const GoalFormSchema = z.object({
  goal: z
    .number({ error: 'Введіть число' })
    .int('Ціль має бути цілим числом')
    .min(1, 'Ціль — щонайменше 1 книжка')
    .max(365, 'Ціль — не більше 365 книжок'),
})

export type GoalFormValues = z.infer<typeof GoalFormSchema>
