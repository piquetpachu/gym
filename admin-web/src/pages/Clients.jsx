import { useEffect, useMemo, useState } from 'react'

import DashboardLayout from '../layouts/DashboardLayout'

import { getClients } from '../services/clientService'

import StatsCard from '../components/StatsCard'
import ClientsTable from '../components/ClientsTable'
import CreateClientModal from '../components/CreateClientModal'
import SearchInput from '../components/SearchInput'

export default function Clients() {
  const [clients, setClients] = useState([])

  const [loading, setLoading] = useState(true)

  const [search, setSearch] = useState('')

  const [openModal, setOpenModal] = useState(false)

  async function loadClients() {
    try {
      const data = await getClients()

      setClients(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadClients()
  }, [])

  const filteredClients = useMemo(() => {
    return clients.filter((client) =>
      client.full_name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [clients, search])

  return (
    <DashboardLayout>
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h1 className="text-4xl font-bold">
            Clientes
          </h1>

          <div className="flex gap-3">
            <SearchInput
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <button
              onClick={() => setOpenModal(true)}
              className="bg-orange-500 hover:bg-orange-600 px-5 py-3 rounded-xl font-semibold whitespace-nowrap"
            >
              Nuevo cliente
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total clientes"
            value={clients.length}
          />

          <StatsCard
            title="Admins"
            value={
              clients.filter(
                (client) => client.role === 'admin'
              ).length
            }
          />

          <StatsCard
            title="Clientes"
            value={
              clients.filter(
                (client) => client.role === 'client'
              ).length
            }
          />
        </div>

        {loading ? (
          <div>
            Cargando...
          </div>
        ) : (
          <ClientsTable
            clients={filteredClients}
          />
        )}

        <CreateClientModal
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
          onCreated={loadClients}
        />
      </div>
    </DashboardLayout>
  )
}