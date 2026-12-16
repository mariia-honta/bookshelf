import { useAddToShelf } from '../../queries/shelf'
import { SHELF_STATUSES, statusLabel, withStatus } from '../../utils/shelf'
import type { BookDetails, ShelfStatus } from '../../types'
import { SaveStatus } from '../ui/SaveStatus'

type AddToShelfButtonsProps = {
  book: BookDetails
}

export function AddToShelfButtons({ book }: AddToShelfButtonsProps) {
  const addToShelf = useAddToShelf()

  function handleAdd(status: ShelfStatus) {
    addToShelf.mutate(
      withStatus(
        {
          workKey: book.key,
          title: book.title,
          authorName: book.authors.join(', ') || 'Автор невідомий',
          coverId: book.coverId,
          status,
          rating: null,
          addedAt: new Date().toISOString(),
          finishedAt: null,
        },
        status,
      ),
    )
  }

  return (
    <>
      <p>Додати на полицю:</p>
      <div className="shelf-buttons">
        {SHELF_STATUSES.map((status) => (
          <button
            key={status}
            type="button"
            disabled={addToShelf.isPending}
            onClick={() => handleAdd(status)}
          >
            {statusLabel(status)}
          </button>
        ))}
      </div>
      <SaveStatus
        isSaving={addToShelf.isPending}
        hasError={addToShelf.isError}
      />
    </>
  )
}
