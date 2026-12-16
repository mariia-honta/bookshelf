import { useRemoveFromShelf, useUpdateShelfItem } from '../../queries/shelf'
import { SHELF_STATUSES, statusLabel, withStatus } from '../../utils/shelf'
import type { ShelfItem } from '../../types'
import { SaveStatus } from '../ui/SaveStatus'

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

  function handleRatingChange(value: string) {
    updateItem.mutate({ ...item, rating: value === '' ? null : Number(value) })
  }

  return (
    <>
      <label>
        Статус:{' '}
        <select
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
        <label>
          Моя оцінка:{' '}
          <select
            value={item.rating ?? ''}
            disabled={isSaving}
            onChange={(event) => handleRatingChange(event.target.value)}
          >
            <option value="">Без оцінки</option>
            {[5, 4, 3, 2, 1].map((rating) => (
              <option key={rating} value={rating}>
                {rating}
              </option>
            ))}
          </select>
        </label>
      )}

      <button
        type="button"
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
