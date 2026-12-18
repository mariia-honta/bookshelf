import { useReadingProgress } from '../../hooks/useReadingProgress'

export function GoalProgress() {
  const { year, goal, read } = useReadingProgress()

  if (read === undefined) {
    return null
  }

  const percent = Math.min(100, Math.round((read / goal) * 100))

  return (
    <div className="goal-progress">
      <div className="goal-progress-text">
        <span>
          Ціль на {year}: {read} з {goal}
        </span>
        <span className="goal-percent">{percent}%</span>
      </div>
      <progress value={read} max={goal} aria-label="Прогрес до цілі" />
    </div>
  )
}
