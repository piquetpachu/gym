import { supabase } from '../lib/supabase'

export async function signUp(data) {
  const { error } = await supabase.auth.signUp({
    email: data.email,
    password: data.password,

    options: {
      data: {
        full_name: data.full_name
      }
    }
  })

  if (error) throw error
}

export async function signIn(data) {
  const { error } = await supabase.auth.signInWithPassword({
    email: data.email,
    password: data.password
  })

  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()

  if (error) throw error
}

export async function getCurrentUser() {
  const {
    data: { user }
  } = await supabase.auth.getUser()

  return user
}