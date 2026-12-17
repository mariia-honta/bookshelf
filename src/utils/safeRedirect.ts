export function safeRedirect(to: string | null): string {
  const fallback = '/shelf'
  if (to === null || !to.startsWith('/')) {
    return fallback
  }
  try {
    const url = new URL(to, window.location.origin)
    if (
      url.origin !== window.location.origin ||
      url.pathname.startsWith('//')
    ) {
      return fallback
    }
    return url.pathname + url.search + url.hash
  } catch {
    return fallback
  }
}
