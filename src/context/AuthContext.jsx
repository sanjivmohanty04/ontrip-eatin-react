import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('oe_user')
    if (saved) {
      try { setUser(JSON.parse(saved)) }
      catch { localStorage.removeItem('oe_user') }
    }
  }, [])

  function signIn(userData) {
    setUser(userData)
    localStorage.setItem('oe_user', JSON.stringify(userData))
  }

  function signOut() {
    setUser(null)
    localStorage.removeItem('oe_user')
    localStorage.removeItem('oe_loc_dismissed')
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}