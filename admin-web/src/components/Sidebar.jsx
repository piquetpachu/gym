import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 p-6">
      <h2 className="text-2xl font-bold text-orange-500 mb-10">
        Gym SaaS
      </h2>

      <nav className="flex flex-col gap-3">
        <Link
          to="/"
          className="p-3 rounded-lg hover:bg-zinc-800 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/clients"
          className="p-3 rounded-lg hover:bg-zinc-800 transition"
        >
          Clientes
        </Link>

        <Link
          to="/plans"
          className="p-3 rounded-lg hover:bg-zinc-800 transition"
        >
          Planes
        </Link>

        <Link
          to="/memberships"
          className="p-3 rounded-lg hover:bg-zinc-800 transition"
        >
          Membresías
        </Link>
      </nav>
    </aside>
  )
}