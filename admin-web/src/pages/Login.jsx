import { useForm } from 'react-hook-form'
import { signIn } from '../services/authService'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm()

  async function onSubmit(data) {
    try {
      await signIn(data)

      navigate('/')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl border border-zinc-800"
      >
        <h1 className="text-3xl font-bold text-white mb-6">
          Iniciar sesión
        </h1>

        <div className="mb-4">
          <input
            type="email"
            placeholder="Correo"
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none"
            {...register('email', {
              required: 'El correo es obligatorio'
            })}
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="mb-6">
          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none"
            {...register('password', {
              required: 'La contraseña es obligatoria'
            })}
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          disabled={isSubmitting}
          className="w-full bg-orange-500 hover:bg-orange-600 transition p-3 rounded-lg text-white font-semibold"
        >
          {isSubmitting ? 'Ingresando...' : 'Ingresar'}
        </button>

        <p className="text-zinc-400 text-sm mt-6 text-center">
          ¿No tenés cuenta?{' '}
          <Link to="/register" className="text-orange-500">
            Registrarse
          </Link>
        </p>
      </form>
    </div>
  )
}