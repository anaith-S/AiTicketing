import { Outlet } from 'react-router-dom'
import { Zap } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f7faf7] px-4 py-8 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#28b423]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#28b423]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white border border-[#e4ebe4] rounded-3xl shadow-ordixa-lg p-8 relative z-10 space-y-6">
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="h-12 w-12 rounded-2xl bg-[#151815] text-[#28b423] shadow-lg flex items-center justify-center">
            <Zap className="h-6 w-6 fill-[#28b423]" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Ordixa Support AI</h1>
          <p className="text-xs text-slate-500 font-medium">Enterprise Intelligence & Ticket Analytics Platform</p>
        </div>

        <Outlet />
      </div>
    </div>
  )
}
