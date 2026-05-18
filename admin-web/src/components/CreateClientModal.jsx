import { useForm } from 'react-hook-form'

import Modal from './Modal'

import { signUp } from '../services/authService'

export default function CreateClientModal({
  isOpen,
  onClose,
  onCreated
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting }
  } = useForm()

  async function onSubmit(data) {
    try {
      await signUp(data)

      reset()

      onClose()

      onCreated()
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
    >
      <h2 className="text-2xl font-bold mb-6">
        Nuevo cliente
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Nombre completo"
          className="w-full p-3 rounded-lg bg-zinc-800 text-white"
          {...register('full_name')}
        />

        <input
          type="email"
          placeholder="Correo"
          className="w-full p-3 rounded-lg bg-zinc-800 text-white"
          {...register('email')}
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-3 rounded-lg bg-zinc-800 text-white"
          {...register('password')}
        />

        <button
          disabled={isSubmitting}
          className="w-full bg-orange-500 hover:bg-orange-600 p-3 rounded-lg font-semibold"
        >
          Crear cliente
        </button>
      </form>
    </Modal>
  )
}