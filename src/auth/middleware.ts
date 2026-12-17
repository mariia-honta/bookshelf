import { redirect, type MiddlewareFunction } from 'react-router'
import { getUser } from './session'
import { safeRedirect } from '../utils/safeRedirect'

export const requireUser: MiddlewareFunction = ({ request }) => {
  if (!getUser()) {
    const { pathname, search } = new URL(request.url)
    const params = new URLSearchParams({ redirectTo: pathname + search })
    throw redirect(`/login?${params}`)
  }
}

export const guestOnly: MiddlewareFunction = ({ request }) => {
  if (getUser()) {
    const redirectTo = new URL(request.url).searchParams.get('redirectTo')
    throw redirect(safeRedirect(redirectTo))
  }
}
