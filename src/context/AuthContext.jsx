import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { demoUsers } from '../data/dashboard'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export const roleHome = { customer: '/dashboard', admin: '/admin', owner: '/owner', staff: '/staff' }

// DEMO authentication only. Credentials are checked against local demo data; nothing is sent anywhere.
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('sov_user', null)
  const [extraUsers, setExtraUsers] = useLocalStorage('sov_users', [])

  const value = useMemo(() => ({
    user,
    login: (email, password) => {
      const found = [...demoUsers, ...extraUsers].find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      )
      if (!found) return { ok: false, error: 'Invalid email or password (try the demo accounts shown below).' }
      const { password: _pw, ...safe } = found
      setUser(safe)
      return { ok: true, user: safe }
    },
    register: ({ name, email, password, phone }) => {
      const all = [...demoUsers, ...extraUsers]
      if (all.some((u) => u.email.toLowerCase() === email.trim().toLowerCase()))
        return { ok: false, error: 'An account with this email already exists.' }
      const u = { id: `u${Date.now()}`, name, email: email.trim(), password, phone, role: 'customer', city: '' }
      setExtraUsers([...extraUsers, u])
      const { password: _pw, ...safe } = u
      setUser(safe)
      return { ok: true, user: safe }
    },
    updateProfile: (patch) => setUser({ ...user, ...patch }),
    logout: () => setUser(null),
  }), [user, extraUsers, setUser, setExtraUsers])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
