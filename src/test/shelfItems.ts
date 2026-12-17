import type { ShelfItem } from '../types'

const year = new Date().getFullYear()

export const shelfItems: ShelfItem[] = [
  {
    id: '1',
    userId: 'mariia',
    workKey: 'OL1W',
    title: 'Тіні забутих предків',
    authorName: 'Михайло Коцюбинський',
    coverId: null,
    status: 'read',
    rating: 5,
    addedAt: `${year}-01-10T10:00:00.000Z`,
    finishedAt: `${year}-02-01T10:00:00.000Z`,
  },
  {
    id: '2',
    userId: 'mariia',
    workKey: 'OL2W',
    title: 'Лісова пісня',
    authorName: 'Леся Українка',
    coverId: null,
    status: 'reading',
    rating: null,
    addedAt: `${year}-03-10T10:00:00.000Z`,
    finishedAt: null,
  },
  {
    id: '3',
    userId: 'mariia',
    workKey: 'OL3W',
    title: 'Кайдашева сім’я',
    authorName: 'Іван Нечуй-Левицький',
    coverId: null,
    status: 'want',
    rating: null,
    addedAt: `${year}-04-10T10:00:00.000Z`,
    finishedAt: null,
  },
]
