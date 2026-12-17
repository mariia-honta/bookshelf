import { useSyncExternalStore } from 'react'
import { z } from 'zod'

const KEY = 'bookshelf-user'

const UserSchema = z.object({
  login: z.string(),
  name: z.string(),
})

export type User = z.infer<typeof UserSchema>

const accounts = [
  { login: 'mariia', password: 'books2026', name: 'Марія' },
  { login: 'reader', password: 'books2026', name: 'Читач' },
]

const listeners = new Set<() => void>()
let lastRaw: string | null = null
let lastUser: User | null = null

function notify() {
  listeners.forEach((listener) => listener())
}

function parseUser(raw: string | null): User | null {
  if (raw === null) {
    return null
  }
  try {
    const data: unknown = JSON.parse(raw)
    const result = UserSchema.safeParse(data)
    return result.success ? result.data : null
  } catch {
    return null
  }
}

export function getUser(): User | null {
  const raw = sessionStorage.getItem(KEY)
  if (raw !== lastRaw) {
    lastRaw = raw
    lastUser = parseUser(raw)
  }
  return lastUser
}

export async function signIn(login: string, password: string): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 300))
  const account = accounts.find(
    (item) => item.login === login && item.password === password,
  )
  if (!account) {
    throw new Error('Невірний логін або пароль')
  }
  const user: User = { login: account.login, name: account.name }
  sessionStorage.setItem(KEY, JSON.stringify(user))
  notify()
  return user
}

export function signOut() {
  sessionStorage.removeItem(KEY)
  notify()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useUser(): User | null {
  return useSyncExternalStore(subscribe, getUser)
}
