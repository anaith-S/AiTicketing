import { Outlet } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar.jsx'
import Navbar from '../components/common/Navbar.jsx'

export default function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[#f2f4f2] text-slate-800 font-sans overflow-hidden">
      {/* Ordixa Dark Sidebar */}
      <Sidebar />
      
      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Navbar />
        <main className="flex-1 p-4 md:p-6 lg:p-7 overflow-y-auto bg-[#f2f4f2]">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
