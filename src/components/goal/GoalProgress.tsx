import { useReadingProgress } from '../../hooks/useReadingProgress'

export function GoalProgress() {
  const { year, goal, read } = useReadingProgress()

  if (read === undefined) {
    return null
  }

  return (
    <div className="goal-progress">
      <span>
        Ціль на {year}: {read} з {goal}
      </span>
      <progress value={read} max={goal} aria-label="Прогрес до цілі" />
    </div>
  )
}
