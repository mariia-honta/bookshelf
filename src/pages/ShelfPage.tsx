import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { shelfQuery } from '../queries/shelf'
import { statusLabel } from '../utils/shelf'
import type { ShelfStatus } from '../types'
import { StatusSwitcher } from '../components/shelf/StatusSwitcher'
import { ShelfList } from '../components/shelf/ShelfList'
import {
  EmptyMessage,
  ErrorMessage,
  Loading,
} from '../components/ui/QueryStatus'
import { GoalProgress } from '../components/goal/GoalProgress'
import { GoalForm } from '../components/goal/GoalForm'

export function ShelfPage() {
  const [status, setStatus] = useState<ShelfStatus>('want')
  const shelf = useQuery(shelfQuery())

  if (shelf.isPending) {
    return <Loading text="Завантажуємо полицю…" />
  }
  if (shelf.isError) {
    return (
      <ErrorMessage
        text="Не вдалося завантажити полицю."
        onRetry={() => shelf.refetch()}
      />
    )
  }

  const counts: Record<ShelfStatus, number> = {
    want: shelf.data.filter((item) => item.status === 'want').length,
    reading: shelf.data.filter((item) => item.status === 'reading').length,
    read: shelf.data.filter((item) => item.status === 'read').length,
  }
  const items = shelf.data.filter((item) => item.status === status)

  return (
    <section>
      <h1>Моя полиця</h1>
      <GoalProgress />
      <GoalForm />
      <StatusSwitcher value={status} counts={counts} onChange={setStatus} />
      {items.length === 0 ? (
        <EmptyMessage
          text={`У розділі «${statusLabel(status)}» поки порожньо.`}
        />
      ) : (
        <ShelfList items={items} />
      )}
    </section>
  )
}
