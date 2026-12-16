export function errorId(id: string) {
  return `${id}-error`
}

export function fieldAria(id: string, error: string | undefined) {
  return {
    'aria-invalid': error !== undefined,
    'aria-describedby': error === undefined ? undefined : errorId(id),
  }
}
