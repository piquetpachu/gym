import DashboardLayout from '../layouts/DashboardLayout'

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold mb-8">
          Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <p className="text-zinc-400 mb-2">
              Clientes activos
            </p>

            <h2 className="text-4xl font-bold">
              120
            </h2>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <p className="text-zinc-400 mb-2">
              Ingresos mensuales
            </p>

            <h2 className="text-4xl font-bold">
              $350K
            </h2>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <p className="text-zinc-400 mb-2">
              Membresías vencidas
            </p>

            <h2 className="text-4xl font-bold">
              8
            </h2>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}