import { SHELF_STATUSES, statusLabel } from '../../utils/shelf'
import type { ShelfStatus } from '../../types'

type StatusSwitcherProps = {
  value: ShelfStatus
  counts: Record<ShelfStatus, number>
  onChange: (status: ShelfStatus) => void
}

export function StatusSwitcher({
  value,
  counts,
  onChange,
}: StatusSwitcherProps) {
  return (
    <div
      className="chips status-switcher"
      role="group"
      aria-label="Статус книжок"
    >
      {SHELF_STATUSES.map((status) => (
        <button
          key={status}
          type="button"
          className="chip"
          aria-pressed={status === value}
          onClick={() => onChange(status)}
        >
          {statusLabel(status)} ({counts[status]})
        </button>
      ))}
    </div>
  )
}
