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
    const interval = setInterval(loadMessages, 3000) // Poll every 3 seconds for instant updates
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

  // Filter internal notes out for customer users
  const visibleMessages = messages.filter((m) => {
    if (role === 'customer') return !m.isInternal
    return true
  })

  return (
    <div className="flex flex-col h-full bg-slate-900/50 rounded-2xl border border-slate-800 p-4">
      {/* Thread Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
          <MessageSquare size={16} className="text-indigo-400" />
          Conversation Stream ({visibleMessages.length} messages)
        </h4>
        <span className="text-[10px] text-slate-400 font-mono">Live Sync</span>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 min-h-[280px] max-h-[500px]">
        {visibleMessages.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            No messages yet. Start the conversation below.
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
                  className={`w-8 h-8 rounded-full shrink-0 border flex items-center justify-center text-xs font-bold ${
                    m.isInternal
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                      : m.senderRole === 'admin'
                      ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                      : m.senderRole === 'agent'
                      ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300'
                      : 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  }`}
                >
                  {m.senderName ? m.senderName[0].toUpperCase() : 'U'}
                </div>

                {/* Message Bubble */}
                <div
                  className={`rounded-2xl p-3.5 text-xs shadow-md space-y-1 ${
                    m.isInternal
                      ? 'bg-amber-950/80 border-2 border-amber-500/50 text-amber-100'
                      : isMe
                      ? 'bg-indigo-600 text-white border border-indigo-500'
                      : 'bg-slate-800 text-slate-200 border border-slate-700'
                  }`}
                >
                  {/* Internal Note Banner */}
                  {m.isInternal && (
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wide text-amber-300 border-b border-amber-500/30 pb-1 mb-1">
                      <Lock size={12} /> Internal Admin/Support Note (Staff Only)
                    </div>
                  )}

                  {/* Sender Meta */}
                  <div className="flex items-center justify-between gap-4 text-[10px] opacity-80 pb-0.5">
                    <span className="font-semibold">{m.senderName || 'User'}</span>
                    <span className="uppercase text-[9px] font-mono px-1 rounded bg-black/20">
                      {m.senderRole}
                    </span>
                  </div>

                  {/* Body */}
                  <p className="whitespace-pre-wrap leading-relaxed text-xs">{m.message}</p>

                  {/* Timestamp */}
                  <div className="text-[9px] text-right opacity-60 pt-1 font-mono">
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
      <form onSubmit={handleSend} className="mt-4 pt-3 border-t border-slate-800 space-y-2">
        {/* Toggle Mode Bar for Staff */}
        {allowInternalNotes && (
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setIsInternal(false)}
              className={`flex-1 py-1 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                !isInternal ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Send size={12} /> Public Customer Reply
            </button>
            <button
              type="button"
              onClick={() => setIsInternal(true)}
              className={`flex-1 py-1 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                isInternal ? 'bg-amber-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Lock size={12} /> Internal Staff Note
            </button>
          </div>
        )}

        {/* Input box */}
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder={
              isInternal
                ? 'Type an internal staff note (visible ONLY to agents & admins)...'
                : 'Write a response to the customer...'
            }
            className={`w-full rounded-xl px-4 py-3 text-xs bg-slate-950 text-white placeholder-slate-500 border focus:outline-none transition-all resize-none ${
              isInternal
                ? 'border-amber-500/50 focus:border-amber-400'
                : 'border-slate-800 focus:border-indigo-500'
            }`}
          />
          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] text-slate-500">
              {isInternal ? 'Private internal note' : 'Customer will receive this reply'}
            </span>
            <button
              type="submit"
              disabled={sending || !text.trim()}
              className={`px-5 py-2 rounded-xl text-xs font-bold text-white shadow-lg flex items-center gap-2 transition-all disabled:opacity-50 ${
                isInternal
                  ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/20'
                  : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/20'
              }`}
            >
              <Send size={14} /> {sending ? 'Sending...' : isInternal ? 'Add Note' : 'Post Reply'}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
