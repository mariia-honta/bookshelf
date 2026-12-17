import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useReadingGoal } from '../../hooks/useReadingGoal'
import { GoalFormSchema, type GoalFormValues } from '../../schemas/goalForm'
import { fieldAria } from '../../utils/fieldAria'
import { FormField } from '../ui/FormField'

export function GoalForm() {
  const [goal, setGoal] = useReadingGoal()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GoalFormValues>({
    resolver: zodResolver(GoalFormSchema),
    defaultValues: { goal },
  })

  function onSubmit(values: GoalFormValues) {
    setGoal(values.goal)
  }

  return (
    <form className="goal-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormField
        id="goal"
        label="Скільки книжок хочу прочитати цього року"
        error={errors.goal?.message}
      >
        <input
          id="goal"
          type="number"
          min={1}
          max={365}
          {...register('goal', { valueAsNumber: true })}
          {...fieldAria('goal', errors.goal?.message)}
        />
      </FormField>
      <button type="submit">Зберегти ціль</button>
    </form>
  )
}
