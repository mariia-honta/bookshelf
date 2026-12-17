import { z } from 'zod'

export const LoginFormSchema = z.object({
  login: z.string().trim().min(1, 'Введіть логін'),
  password: z.string().min(1, 'Введіть пароль'),
})

export type LoginFormValues = z.infer<typeof LoginFormSchema>
