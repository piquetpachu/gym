export default function ClientsTable({
  clients
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-zinc-800">
          <tr>
            <th className="text-left p-4">
              Nombre
            </th>

            <th className="text-left p-4">
              Teléfono
            </th>

            <th className="text-left p-4">
              Rol
            </th>

            <th className="text-left p-4">
              Estado
            </th>
          </tr>
        </thead>

        <tbody>
          {clients.map((client) => (
            <tr
              key={client.id}
              className="border-t border-zinc-800 hover:bg-zinc-800/40 transition"
            >
              <td className="p-4">
                {client.full_name}
              </td>

              <td className="p-4">
                {client.phone || '-'}
              </td>

              <td className="p-4 capitalize">
                {client.role}
              </td>

              <td className="p-4">
                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                  Activo
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}