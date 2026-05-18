import { useForm } from 'react-hook-form'
import { signUp } from '../services/authService'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm()

  async function onSubmit(data) {
    try {
      await signUp(data)

      alert('Cuenta creada correctamente')

      navigate('/login')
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
          Crear cuenta
        </h1>

        <div className="mb-4">
          <input
            type="text"
            placeholder="Nombre completo"
            className="w-full p-3 rounded-lg bg-zinc-800 text-white outline-none"
            {...register('full_name', {
              required: 'El nombre es obligatorio'
            })}
          />

          {errors.full_name && (
            <p className="text-red-500 text-sm mt-1">
              {errors.full_name.message}
            </p>
          )}
        </div>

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
              required: 'La contraseña es obligatoria',
              minLength: {
                value: 6,
                message: 'Mínimo 6 caracteres'
              }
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
          {isSubmitting ? 'Creando...' : 'Crear cuenta'}
        </button>

        <p className="text-zinc-400 text-sm mt-6 text-center">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" className="text-orange-500">
            Iniciar sesión
          </Link>
        </p>
      </form>
    </div>
  )
}