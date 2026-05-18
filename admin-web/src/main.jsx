import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'

import App from './App'

import { supabase } from './lib/supabase'

import { useAuthStore } from './store/authStore'

import { getProfile } from './services/profileService'

const {
  setUser,
  setProfile,
  setLoading
} = useAuthStore.getState()

async function loadSession() {
  try {
    const {
      data: { session }
    } = await supabase.auth.getSession()

    console.log('session:', session)

    if (session?.user) {
      setUser(session.user)

      const profile = await getProfile(session.user.id)

      console.log('profile:', profile)

      setProfile(profile)
    }
  } catch (error) {
    console.error(error)
  } finally {
    console.log('loading false')

    setLoading(false)
  }
}

loadSession()

supabase.auth.onAuthStateChange(async (_, session) => {
  try {
    if (session?.user) {
      setUser(session.user)

      const profile = await getProfile(session.user.id)

      setProfile(profile)
    } else {
      setUser(null)
      setProfile(null)
    }
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)