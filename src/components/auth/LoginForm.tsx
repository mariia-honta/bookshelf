import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useSearchParams } from 'react-router'
import { signIn } from '../../auth/session'
import { LoginFormSchema, type LoginFormValues } from '../../schemas/loginForm'
import { fieldAria } from '../../utils/fieldAria'
import { safeRedirect } from '../../utils/safeRedirect'
import { FormField } from '../ui/FormField'

export function LoginForm() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: { login: '', password: '' },
  })

  async function onSubmit(values: LoginFormValues) {
    try {
      await signIn(values.login, values.password)
      navigate(safeRedirect(searchParams.get('redirectTo')), { replace: true })
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : 'Не вдалося увійти',
      })
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormField id="login" label="Логін" error={errors.login?.message}>
        <input
          id="login"
          autoComplete="username"
          {...register('login')}
          {...fieldAria('login', errors.login?.message)}
        />
      </FormField>

      <FormField id="password" label="Пароль" error={errors.password?.message}>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          {...register('password')}
          {...fieldAria('password', errors.password?.message)}
        />
      </FormField>

      {errors.root && (
        <p role="alert" className="field-error">
          {errors.root.message}
        </p>
      )}

      <button
        type="submit"
        className="button button-primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Входимо…' : 'Увійти'}
      </button>
    </form>
  )
}
