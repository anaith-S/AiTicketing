import { useAuth } from './useAuth.js'
import { ROLES } from '../utils/constants.js'

export function useRole() {
  const { role } = useAuth()
  return {
    role,
    isCustomer: role === ROLES.CUSTOMER,
    isAgent: role === ROLES.AGENT,
    isAdmin: role === ROLES.ADMIN,
  }
}
