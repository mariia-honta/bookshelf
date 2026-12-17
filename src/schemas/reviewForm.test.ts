import { describe, expect, it } from 'vitest'
import { ReviewFormSchema } from './reviewForm'

describe('ReviewFormSchema', () => {
  it('приймає правильні дані й обрізає пробіли', () => {
    const result = ReviewFormSchema.safeParse({
      name: '  Марія  ',
      rating: 5,
      text: 'Дуже цікава книжка!',
    })

    expect(result.success).toBe(true)
    expect(result.data?.name).toBe('Марія')
  })

  it('відхиляє закоротке ім’я, оцінку поза 1–5 і короткий текст', () => {
    const result = ReviewFormSchema.safeParse({
      name: 'М',
      rating: 6,
      text: 'Коротко',
    })

    expect(result.success).toBe(false)
    const messages = result.error?.issues.map((issue) => issue.message)
    expect(messages).toEqual([
      'Ім’я має містити щонайменше 2 символи',
      'Оберіть оцінку від 1 до 5',
      'Відгук має містити щонайменше 10 символів',
    ])
  })
})
