import type { z } from 'zod'

export class HttpError extends Error {
  status: number
  constructor(status: number) {
    super(`Сервер відповів зі статусом ${status}`)
    this.name = 'HttpError'
    this.status = status
  }
}

export async function getJson<T>(
  url: string,
  schema: z.ZodType<T>,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new HttpError(response.status)
  }
  const data: unknown = await response.json()
  return schema.parse(data)
}

export async function sendJson<T>(
  url: string,
  method: 'POST' | 'PUT' | 'DELETE',
  body: unknown,
  schema: z.ZodType<T>,
): Promise<T> {
  const response = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!response.ok) {
    throw new HttpError(response.status)
  }
  const data: unknown = await response.json()
  return schema.parse(data)
}
