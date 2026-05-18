import { supabase } from '../lib/supabase'

export async function getClients() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', {
      ascending: false
    })

  if (error) throw error

  return data
}

export async function createClient(client) {
  const { data, error } = await supabase
    .from('profiles')
    .insert([
      {
        full_name: client.full_name,
        email: client.email,
        phone: client.phone,
        role: 'client'
      }
    ])
    .select()
    .single()

  if (error) throw error

  return data
}