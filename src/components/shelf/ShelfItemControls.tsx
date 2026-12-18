import { useRemoveFromShelf, useUpdateShelfItem } from '../../queries/shelf'
import { SHELF_STATUSES, statusLabel, withStatus } from '../../utils/shelf'
import type { ShelfItem } from '../../types'
import { SaveStatus } from '../ui/SaveStatus'
import { StarRating } from '../ui/StarRating'

type ShelfItemControlsProps = {
  item: ShelfItem
}

export function ShelfItemControls({ item }: ShelfItemControlsProps) {
  const updateItem = useUpdateShelfItem()
  const removeItem = useRemoveFromShelf()
  const isSaving = updateItem.isPending || removeItem.isPending

  function handleStatusChange(value: string) {
    const status = SHELF_STATUSES.find((option) => option === value)
    if (status !== undefined) {
      updateItem.mutate(withStatus(item, status))
    }
  }

  return (
    <>
      <label>
        Статус:{' '}
        <select
          className="select"
          value={item.status}
          disabled={isSaving}
          onChange={(event) => handleStatusChange(event.target.value)}
        >
          {SHELF_STATUSES.map((status) => (
            <option key={status} value={status}>
              {statusLabel(status)}
            </option>
          ))}
        </select>
      </label>

      {item.status === 'read' && (
        <StarRating
          name={`rating-${item.id}`}
          label="Моя оцінка"
          value={item.rating}
          disabled={isSaving}
          onChange={(rating) => updateItem.mutate({ ...item, rating })}
        />
      )}

      <button
        type="button"
        className="button button-ghost"
        disabled={isSaving}
        onClick={() => removeItem.mutate(item.id)}
      >
        Прибрати з полиці
      </button>

      <SaveStatus
        isSaving={isSaving}
        hasError={updateItem.isError || removeItem.isError}
      />
    </>
  )
}
