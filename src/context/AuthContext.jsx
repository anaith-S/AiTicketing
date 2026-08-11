import { createContext, useContext, useEffect, useState } from 'react'
import { DEMO_USERS, ROLES } from '../utils/constants.js'

const AuthContext = createContext(null)
const DEMO_USER_STORAGE_KEY = 'support_ticket_active_demo_user'

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const storedUid = localStorage.getItem(DEMO_USER_STORAGE_KEY)
      let foundUser = DEMO_USERS.find((u) => u.uid === storedUid)
      if (!foundUser) {
        // Default to Admin or Enterprise Customer for immediate preview
        foundUser = DEMO_USERS[4] // Admin
        localStorage.setItem(DEMO_USER_STORAGE_KEY, foundUser.uid)
      }
      setCurrentUser(foundUser)
    } catch (err) {
      setCurrentUser(DEMO_USERS[4])
    } finally {
      setLoading(false)
    }
  }, [])

  const switchDemoUser = (uid) => {
    const target = DEMO_USERS.find((u) => u.uid === uid)
    if (target) {
      setCurrentUser(target)
      localStorage.setItem(DEMO_USER_STORAGE_KEY, uid)
    }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem(DEMO_USER_STORAGE_KEY)
  }

  const value = {
    user: currentUser,
    profile: currentUser,
    role: currentUser?.role || ROLES.CUSTOMER,
    customerType: currentUser?.customerType || 'Free',
    loading,
    isAuthenticated: !!currentUser,
    switchDemoUser,
    logout,
    demoUsers: DEMO_USERS,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
