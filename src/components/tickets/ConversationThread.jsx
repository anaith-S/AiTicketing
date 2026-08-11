import { useEffect, useRef, useState } from 'react'
import { Lock, MessageSquare, Send, Shield, User, UserCheck } from 'lucide-react'
import { addMessage, getTicketMessages } from '../../services/ticketService.js'
import { useAuth } from '../../hooks/useAuth.js'
import { formatDate } from '../../utils/formatters.js'

export default function ConversationThread({ ticketId, allowInternalNotes = false, initialReply = '' }) {
  const { user, role } = useAuth()
  const [messages, setMessages] = useState([])
  const [text, setText] = useState(initialReply || '')
  const [isInternal, setIsInternal] = useState(false)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  const loadMessages = async () => {
    if (!ticketId) return
    const msgs = await getTicketMessages(ticketId)
    setMessages(msgs)
  }

  useEffect(() => {
    loadMessages()
    const interval = setInterval(loadMessages, 3000)
    return () => clearInterval(interval)
  }, [ticketId])

  useEffect(() => {
    if (initialReply) {
      setText(initialReply)
    }
  }, [initialReply])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!text.trim()) return

    setSending(true)
    try {
      await addMessage(ticketId, {
        senderId: user?.uid || 'user-unknown',
        senderName: user?.displayName || 'User',
        senderRole: role || 'customer',
        message: text.trim(),
        isInternal: allowInternalNotes ? isInternal : false,
      })
      setText('')
      await loadMessages()
    } catch (err) {
      console.error(err)
    } finally {
      setSending(false)
    }
  }

  const visibleMessages = messages.filter((m) => {
    if (role === 'customer') return !m.isInternal
    return true
  })

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-[#e4ebe4] p-5 shadow-ordixa">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
          <MessageSquare size={16} className="text-[#28b423]" />
          Conversation Activity ({visibleMessages.length} messages)
        </h4>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#e9f8e8] text-[#1b8018]">
          Live Updates
        </span>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 min-h-[280px] max-h-[500px]">
        {visibleMessages.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs font-medium">
            No messages yet. Start the conversation thread below.
          </div>
        ) : (
          visibleMessages.map((m) => {
            const isMe = m.senderId === user?.uid
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${isMe ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* User Avatar */}
                <div
                  className={`w-9 h-9 rounded-2xl shrink-0 flex items-center justify-center text-xs font-black shadow-sm ${
                    m.isInternal
                      ? 'bg-amber-100 text-amber-800 border border-amber-300'
                      : m.senderRole === 'admin'
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : m.senderRole === 'agent'
                      ? 'bg-[#e9f8e8] text-[#1b8018] border border-[#bdf0bb]'
                      : 'bg-blue-100 text-blue-800 border border-blue-300'
                  }`}
                >
                  {m.senderName ? m.senderName[0].toUpperCase() : 'U'}
                </div>

                {/* Message Bubble */}
                <div
                  className={`rounded-3xl p-4 text-xs space-y-1.5 shadow-sm ${
                    m.isInternal
                      ? 'bg-amber-50 border border-amber-200 text-amber-900'
                      : isMe
                      ? 'bg-[#28b423] text-white'
                      : 'bg-[#f2f4f2] text-slate-800 border border-slate-200'
                  }`}
                >
                  {m.isInternal && (
                    <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-amber-800 border-b border-amber-200 pb-1 mb-1">
                      <Lock size={12} /> Staff Internal Note
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-4 text-[10px] opacity-80 pb-0.5">
                    <span className="font-extrabold">{m.senderName || 'User'}</span>
                    <span className="uppercase text-[9px] font-bold px-2 py-0.5 rounded-full bg-black/10">
                      {m.senderRole}
                    </span>
                  </div>

                  <p className="whitespace-pre-wrap leading-relaxed font-medium text-xs">{m.message}</p>

                  <div className="text-[9px] text-right opacity-70 pt-1 font-mono">
                    {formatDate(m.createdAt)}
                  </div>
                </div>
              </div>
            )
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Reply Form */}
      <form onSubmit={handleSend} className="mt-4 pt-3 border-t border-slate-100 space-y-3">
        {allowInternalNotes && (
          <div className="flex items-center gap-2 bg-[#f2f4f2] p-1.5 rounded-full border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setIsInternal(false)}
              className={`flex-1 py-1.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                !isInternal ? 'bg-[#28b423] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Send size={13} /> Public Reply
            </button>
            <button
              type="button"
              onClick={() => setIsInternal(true)}
              className={`flex-1 py-1.5 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                isInternal ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Lock size={13} /> Internal Note
            </button>
          </div>
        )}

        <div className="space-y-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder={
              isInternal
                ? 'Type an internal staff note (visible ONLY to agents & admins)...'
                : 'Write a public response...'
            }
            className={`w-full rounded-2xl px-4 py-3 text-xs bg-[#f2f4f2] text-slate-900 placeholder-slate-400 border focus:outline-none focus:bg-white transition-all resize-none font-medium ${
              isInternal ? 'border-amber-300 focus:border-amber-500' : 'border-slate-200 focus:border-[#28b423]'
            }`}
          />
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-medium">
              {isInternal ? 'Private internal staff note' : 'Customer will see this reply'}
            </span>
            <button
              type="submit"
              disabled={sending || !text.trim()}
              className={`px-6 py-2.5 rounded-full text-xs font-extrabold text-white shadow flex items-center gap-2 transition-all disabled:opacity-50 ${
                isInternal
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-[#28b423] hover:bg-[#229e1e] shadow-ordixa-green'
              }`}
            >
              <Send size={14} /> {sending ? 'Sending...' : isInternal ? 'Save Note' : 'Post Response'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
