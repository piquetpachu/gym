import { signOut } from '../services/authService'

import { useAuthStore } from '../store/authStore'

export default function Navbar() {
  const profile = useAuthStore((state) => state.profile)

  async function handleLogout() {
    await signOut()
  }

  return (
    <header className="h-20 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between px-6">
      <div>
        <h1 className="text-xl font-semibold">
          Panel Administrativo
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-medium">
            {profile?.full_name}
          </p>

          <p className="text-sm text-zinc-400 capitalize">
            {profile?.role}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
        >
          Salir
        </button>
      </div>
    </header>
  )
}