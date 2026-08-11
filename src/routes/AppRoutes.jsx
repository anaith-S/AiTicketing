import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute.jsx'
import RoleRoute from './RoleRoute.jsx'
import DashboardLayout from '../layouts/DashboardLayout.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

import Login from '../pages/auth/Login.jsx'
import Register from '../pages/auth/Register.jsx'

import CustomerDashboard from '../pages/customer/CustomerDashboard.jsx'
import CreateTicket from '../pages/customer/CreateTicket.jsx'
import MyTickets from '../pages/customer/MyTickets.jsx'
import CustomerTicketDetail from '../pages/customer/TicketDetail.jsx'

import AgentDashboard from '../pages/agent/AgentDashboard.jsx'
import AssignedTickets from '../pages/agent/AssignedTickets.jsx'
import AgentTicketDetail from '../pages/agent/TicketDetail.jsx'

import AdminDashboard from '../pages/admin/AdminDashboard.jsx'
import AllTickets from '../pages/admin/AllTickets.jsx'
import AIRulesPage from '../pages/admin/AIRulesPage.jsx'
import AgentsPage from '../pages/admin/AgentsPage.jsx'
import AnalyticsPage from '../pages/admin/AnalyticsPage.jsx'
import TicketInfoPage from '../pages/common/TicketInfoPage.jsx'

import { ROLES } from '../utils/constants.js'
import { useAuth } from '../hooks/useAuth.js'

function RootRedirect() {
  const { role, isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (role === ROLES.ADMIN) return <Navigate to="/admin" replace />
  if (role === ROLES.AGENT) return <Navigate to="/agent" replace />
  return <Navigate to="/customer" replace />
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Authenticated */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          {/* Customer */}
          <Route element={<RoleRoute allow={[ROLES.CUSTOMER]} />}>
            <Route path="/customer" element={<CustomerDashboard />} />
            <Route path="/customer/tickets/new" element={<CreateTicket />} />
            <Route path="/customer/tickets" element={<MyTickets />} />
            <Route path="/customer/tickets/:ticketId" element={<CustomerTicketDetail />} />
            <Route path="/customer/tickets/:ticketId/info" element={<TicketInfoPage />} />
          </Route>

          {/* Agent */}
          <Route element={<RoleRoute allow={[ROLES.AGENT]} />}>
            <Route path="/agent" element={<AgentDashboard />} />
            <Route path="/agent/tickets" element={<AssignedTickets />} />
            <Route path="/agent/tickets/:ticketId" element={<AgentTicketDetail />} />
            <Route path="/agent/tickets/:ticketId/info" element={<TicketInfoPage />} />
          </Route>

          {/* Admin */}
          <Route element={<RoleRoute allow={[ROLES.ADMIN]} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/tickets" element={<AllTickets />} />
            <Route path="/admin/tickets/:ticketId" element={<AgentTicketDetail />} />
            <Route path="/admin/tickets/:ticketId/info" element={<TicketInfoPage />} />
            <Route path="/admin/ai-rules" element={<AIRulesPage />} />
            <Route path="/admin/agents" element={<AgentsPage />} />
            <Route path="/admin/analytics" element={<AnalyticsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="/unauthorized" element={<div className="p-8 text-center text-slate-300">You don't have permission to view this page.</div>} />
      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<div className="p-8 text-center text-slate-300">404 - Page not found.</div>} />
    </Routes>
  )
}
