type SaveStatusProps = {
  isSaving: boolean
  hasError: boolean
}

export function SaveStatus({ isSaving, hasError }: SaveStatusProps) {
  return (
    <>
      {isSaving && <p role="status">Зберігаємо…</p>}
      {hasError && (
        <p role="alert" className="field-error">
          Не вдалося зберегти зміни. Спробуйте ще раз.
        </p>
      )}
    </>
  )
}
