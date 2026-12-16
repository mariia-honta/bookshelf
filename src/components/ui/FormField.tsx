import type { ReactNode } from 'react'
import { errorId } from '../../utils/fieldAria'

type FormFieldProps = {
  id: string
  label: string
  error: string | undefined
  children: ReactNode
}

export function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error !== undefined && (
        <p id={errorId(id)} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}
