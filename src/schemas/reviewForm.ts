import { z } from 'zod'

export const ReviewFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Ім’я має містити щонайменше 2 символи')
    .max(30, 'Ім’я має містити не більше 30 символів'),
  rating: z
    .number()
    .int()
    .min(1, 'Оберіть оцінку від 1 до 5')
    .max(5, 'Оберіть оцінку від 1 до 5'),
  text: z
    .string()
    .trim()
    .min(10, 'Відгук має містити щонайменше 10 символів')
    .max(1000, 'Відгук має містити не більше 1000 символів'),
})

export type ReviewFormValues = z.infer<typeof ReviewFormSchema>
