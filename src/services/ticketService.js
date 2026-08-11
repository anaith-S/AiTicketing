import { addDoc, collection, doc, setDoc, updateDoc } from 'firebase/firestore'
import { db } from './firebase.js'
import { TICKET_PRIORITY, TICKET_STATUS } from '../utils/constants.js'
import { logActivity } from './activityService.js'
import { requestAIAnalysis } from './aiService.js'

const LOCAL_STORAGE_TICKETS_KEY = 'support_tickets_data'
const LOCAL_STORAGE_MESSAGES_KEY = 'support_ticket_messages'

const INITIAL_SAMPLE_TICKETS = [
  {
    id: 'tck-1001',
    customerId: 'customer-enterprise-01',
    customerName: 'Alex Mercer',
    customerEmail: 'alex.enterprise@acme.com',
    customerType: 'Enterprise',
    subject: 'CRITICAL: Unauthorized login attempts & potential security data breach detected',
    description: 'Our security monitoring system logged 45 unauthorized root login attempts from an unknown IP range (194.26.29.x). We suspect suspicious session hijacking or an auth token breach on our production instance. Requesting immediate audit and session invalidation.',
    category: 'Security',
    priority: TICKET_PRIORITY.CRITICAL,
    status: TICKET_STATUS.OPEN,
    assignedAgentId: 'agent-tier2-01',
    assignedAgentName: 'David Miller',
    productModule: 'Authentication & Access',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 1).toISOString(),
  },
  {
    id: 'tck-1002',
    customerId: 'customer-vip-02',
    customerName: 'Sarah Connor',
    customerEmail: 'sarah.vip@techcorp.io',
    customerType: 'VIP',
    subject: 'Duplicate charge of $1,299 on annual subscription invoice',
    description: 'We were charged twice for our VIP annual plan on credit card ending 4419 on August 10th. Invoice numbers INV-8921 and INV-8922 both appear on our Stripe billing statement. Please issue an immediate refund for the duplicate charge.',
    category: 'Billing',
    priority: TICKET_PRIORITY.HIGH,
    status: TICKET_STATUS.IN_PROGRESS,
    assignedAgentId: 'agent-tier2-01',
    assignedAgentName: 'David Miller',
    productModule: 'Payment Gateway & Billing',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'tck-1003',
    customerId: 'customer-free-03',
    customerName: 'John Doe',
    customerEmail: 'john.free@gmail.com',
    customerType: 'Free',
    subject: 'Cannot export CSV report from analytics dashboard',
    description: 'When I click "Export to CSV" on the traffic analytics page, the button shows a loading spinner for 5 seconds and then displays a HTTP 500 error. Browser console logs show Uncaught TypeError in bundle.js.',
    category: 'Technical',
    priority: TICKET_PRIORITY.MEDIUM,
    status: TICKET_STATUS.OPEN,
    assignedAgentId: null,
    assignedAgentName: 'Unassigned',
    productModule: 'Dashboard & UI',
    createdAt: new Date(Date.now() - 3600000 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 30).toISOString(),
  },
  {
    id: 'tck-1004',
    customerId: 'customer-enterprise-01',
    customerName: 'Alex Mercer',
    customerEmail: 'alex.enterprise@acme.com',
    customerType: 'Enterprise',
    subject: 'Webhook event delivery failing intermittently with HTTP 504 gateway timeout',
    description: 'Our webhooks endpoint receives ~15% HTTP 504 timeouts on peak webhooks payloads. We need higher rate limits and retry configurations enabled for our API tier.',
    category: 'Technical',
    priority: TICKET_PRIORITY.HIGH,
    status: TICKET_STATUS.WAITING_ON_CUSTOMER,
    assignedAgentId: 'agent-tier2-01',
    assignedAgentName: 'David Miller',
    productModule: 'API & Webhooks',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'tck-1005',
    customerId: 'customer-vip-02',
    customerName: 'Sarah Connor',
    customerEmail: 'sarah.vip@techcorp.io',
    customerType: 'VIP',
    subject: 'Request feature: SSO Integration with Okta and SAML 2.0',
    description: 'Our enterprise IT department requires Single Sign-On (SSO) via Okta to enforce MFA across all employees using this platform.',
    category: 'Feature Request',
    priority: TICKET_PRIORITY.LOW,
    status: TICKET_STATUS.RESOLVED,
    assignedAgentId: 'agent-tier2-01',
    assignedAgentName: 'David Miller',
    productModule: 'Authentication & Access',
    createdAt: new Date(Date.now() - 3600000 * 96).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
]

const INITIAL_SAMPLE_MESSAGES = {
  'tck-1001': [
    {
      id: 'msg-101',
      ticketId: 'tck-1001',
      senderId: 'customer-enterprise-01',
      senderName: 'Alex Mercer',
      senderRole: 'customer',
      message: 'Our security monitoring system logged 45 unauthorized root login attempts from an unknown IP range (194.26.29.x). We suspect suspicious session hijacking or an auth token breach on our production instance. Requesting immediate audit and session invalidation.',
      isInternal: false,
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 'msg-102',
      ticketId: 'tck-1001',
      senderId: 'admin-lead-01',
      senderName: 'Elena Rostova (Admin)',
      senderRole: 'admin',
      message: 'INTERNAL NOTE: Escalating to SOC Security team. IP 194.26.29.x has been added to cloudflare WAF drop list. Check JWT secret rotation logs.',
      isInternal: true,
      createdAt: new Date(Date.now() - 3600000 * 1.5).toISOString(),
    },
  ],
  'tck-1002': [
    {
      id: 'msg-201',
      ticketId: 'tck-1002',
      senderId: 'customer-vip-02',
      senderName: 'Sarah Connor',
      senderRole: 'customer',
      message: 'We were charged twice for our VIP annual plan on credit card ending 4419 on August 10th. Invoice numbers INV-8921 and INV-8922 both appear on our Stripe billing statement.',
      isInternal: false,
      createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    },
    {
      id: 'msg-202',
      ticketId: 'tck-1002',
      senderId: 'agent-tier2-01',
      senderName: 'David Miller',
      senderRole: 'agent',
      message: 'Hi Sarah, I am looking into Stripe logs now. I see INV-8922 was triggered by a webhook retry bug. I will process a refund of $1,299 back to card ending 4419.',
      isInternal: false,
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
  ],
}

// Get all stored tickets
export function getStoredTickets() {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_TICKETS_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (err) {
    console.warn('Error reading stored tickets:', err)
  }
  localStorage.setItem(LOCAL_STORAGE_TICKETS_KEY, JSON.stringify(INITIAL_SAMPLE_TICKETS))
  INITIAL_SAMPLE_TICKETS.forEach((t) => requestAIAnalysis(t))
  return INITIAL_SAMPLE_TICKETS
}

function saveStoredTickets(tickets) {
  localStorage.setItem(LOCAL_STORAGE_TICKETS_KEY, JSON.stringify(tickets))
}

// Get stored messages
export function getStoredMessages() {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_MESSAGES_KEY)
    if (stored) return JSON.parse(stored)
  } catch (err) {
    console.warn('Error reading stored messages:', err)
  }
  localStorage.setItem(LOCAL_STORAGE_MESSAGES_KEY, JSON.stringify(INITIAL_SAMPLE_MESSAGES))
  return INITIAL_SAMPLE_MESSAGES
}

function saveStoredMessages(msgsMap) {
  localStorage.setItem(LOCAL_STORAGE_MESSAGES_KEY, JSON.stringify(msgsMap))
}

// --- CRUD Operations ---------------------------------------------------

export async function createTicket({ customerId, customerName, customerEmail, customerType, subject, description, category, priority, productModule }) {
  const tickets = getStoredTickets()
  const ticketId = 'tck-' + (Math.floor(Math.random() * 9000) + 1000)

  const newTicket = {
    id: ticketId,
    customerId: customerId || 'customer-anonymous',
    customerName: customerName || 'Valued Customer',
    customerEmail: customerEmail || 'customer@example.com',
    customerType: customerType || 'Free',
    subject,
    description,
    category: category || 'Technical',
    priority: priority || TICKET_PRIORITY.MEDIUM,
    status: TICKET_STATUS.OPEN,
    assignedAgentId: null,
    assignedAgentName: 'Unassigned',
    productModule: productModule || 'General Inquiry',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  // Trigger AI analysis automatically on creation
  const aiRec = await requestAIAnalysis(newTicket)
  if (aiRec) {
    newTicket.aiRecommendationId = aiRec.id
    newTicket.category = aiRec.category
    newTicket.priority = aiRec.priority
  }

  tickets.unshift(newTicket)
  saveStoredTickets(tickets)

  // Seed initial message thread
  const messagesMap = getStoredMessages()
  messagesMap[ticketId] = [
    {
      id: 'msg-' + Date.now(),
      ticketId,
      senderId: newTicket.customerId,
      senderName: newTicket.customerName,
      senderRole: 'customer',
      message: description,
      isInternal: false,
      createdAt: newTicket.createdAt,
    },
  ]
  saveStoredMessages(messagesMap)

  // Sync to Firebase Cloud Firestore if db is available
  if (db) {
    try {
      await setDoc(doc(db, 'tickets', ticketId), newTicket)
      await addDoc(collection(db, 'tickets', ticketId, 'messages'), messagesMap[ticketId][0])
    } catch (err) {
      console.warn('Firestore cloud sync notice (saved locally):', err)
    }
  }

  logActivity({
    userId: newTicket.customerId,
    userName: newTicket.customerName,
    userRole: 'customer',
    action: 'ticket_created',
    targetType: 'ticket',
    targetId: ticketId,
    details: `Ticket "${subject}" submitted (${newTicket.category} / ${newTicket.priority.toUpperCase()})`,
  })

  return ticketId
}

export async function getTicketById(ticketId) {
  const tickets = getStoredTickets()
  return tickets.find((t) => t.id === ticketId) || null
}

export async function listTickets({ role, uid, status, category, priority, agentId, searchQuery, page = 1, pageSize = 10 }) {
  let tickets = getStoredTickets()

  if (role === 'customer') {
    tickets = tickets.filter((t) => t.customerId === uid || t.customerEmail?.includes(uid))
  } else if (role === 'agent' && agentId) {
    tickets = tickets.filter((t) => t.assignedAgentId === agentId || !t.assignedAgentId)
  }

  if (status && status !== 'all') {
    tickets = tickets.filter((t) => t.status === status)
  }
  if (category && category !== 'all') {
    tickets = tickets.filter((t) => t.category === category)
  }
  if (priority && priority !== 'all') {
    tickets = tickets.filter((t) => t.priority === priority)
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    tickets = tickets.filter(
      (t) =>
        t.subject.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.customerName?.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q)
    )
  }

  tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const total = tickets.length
  const totalPages = Math.ceil(total / pageSize) || 1
  const paginatedTickets = tickets.slice((page - 1) * pageSize, page * pageSize)

  return {
    tickets: paginatedTickets,
    total,
    page,
    totalPages,
  }
}

export async function updateTicketStatus(ticketId, status, updatedBy = 'System') {
  const tickets = getStoredTickets()
  const index = tickets.findIndex((t) => t.id === ticketId)
  if (index !== -1) {
    tickets[index].status = status
    tickets[index].updatedAt = new Date().toISOString()
    saveStoredTickets(tickets)

    if (db) {
      try {
        await updateDoc(doc(db, 'tickets', ticketId), { status, updatedAt: new Date().toISOString() })
      } catch (e) {
        /* fallback */
      }
    }

    logActivity({
      action: 'status_updated',
      targetType: 'ticket',
      targetId: ticketId,
      details: `Status changed to "${status.replace('_', ' ').toUpperCase()}" by ${updatedBy}`,
    })
  }
}

export async function assignTicket(ticketId, agentId, agentName, assignedBy = 'Admin') {
  const tickets = getStoredTickets()
  const index = tickets.findIndex((t) => t.id === ticketId)
  if (index !== -1) {
    tickets[index].assignedAgentId = agentId
    tickets[index].assignedAgentName = agentName
    if (tickets[index].status === TICKET_STATUS.OPEN) {
      tickets[index].status = TICKET_STATUS.IN_PROGRESS
    }
    tickets[index].updatedAt = new Date().toISOString()
    saveStoredTickets(tickets)

    if (db) {
      try {
        await updateDoc(doc(db, 'tickets', ticketId), {
          assignedAgentId: agentId,
          assignedAgentName: agentName,
          status: tickets[index].status,
          updatedAt: new Date().toISOString(),
        })
      } catch (e) {}
    }

    logActivity({
      action: 'ticket_assigned',
      targetType: 'ticket',
      targetId: ticketId,
      details: `Ticket assigned to agent ${agentName} by ${assignedBy}`,
    })
  }
}

export async function updateTicketFields(ticketId, fields, updatedBy = 'User') {
  const tickets = getStoredTickets()
  const index = tickets.findIndex((t) => t.id === ticketId)
  if (index !== -1) {
    tickets[index] = {
      ...tickets[index],
      ...fields,
      updatedAt: new Date().toISOString(),
    }
    saveStoredTickets(tickets)

    if (db) {
      try {
        await updateDoc(doc(db, 'tickets', ticketId), { ...fields, updatedAt: new Date().toISOString() })
      } catch (e) {}
    }

    logActivity({
      action: 'ticket_updated',
      targetType: 'ticket',
      targetId: ticketId,
      details: `Ticket fields updated by ${updatedBy}`,
    })
  }
}

// --- Messages & Internal Notes -----------------------------------------

export async function getTicketMessages(ticketId) {
  const messagesMap = getStoredMessages()
  return messagesMap[ticketId] || []
}

export async function addMessage(ticketId, { senderId, senderName, senderRole, message, isInternal = false }) {
  const messagesMap = getStoredMessages()
  if (!messagesMap[ticketId]) messagesMap[ticketId] = []

  const newMsg = {
    id: 'msg-' + Date.now(),
    ticketId,
    senderId,
    senderName,
    senderRole,
    message,
    isInternal,
    createdAt: new Date().toISOString(),
  }

  messagesMap[ticketId].push(newMsg)
  saveStoredMessages(messagesMap)

  if (db) {
    try {
      await addDoc(collection(db, 'tickets', ticketId, 'messages'), newMsg)
    } catch (e) {}
  }

  const tickets = getStoredTickets()
  const tIndex = tickets.findIndex((t) => t.id === ticketId)
  if (tIndex !== -1) {
    tickets[tIndex].updatedAt = new Date().toISOString()
    if (senderRole === 'customer' && tickets[tIndex].status === TICKET_STATUS.WAITING_ON_CUSTOMER) {
      tickets[tIndex].status = TICKET_STATUS.IN_PROGRESS
    } else if (senderRole !== 'customer' && !isInternal) {
      tickets[tIndex].status = TICKET_STATUS.WAITING_ON_CUSTOMER
    }
    saveStoredTickets(tickets)
  }

  logActivity({
    userId: senderId,
    userName: senderName,
    userRole: senderRole,
    action: isInternal ? 'internal_note_added' : 'message_sent',
    targetType: 'ticket',
    targetId: ticketId,
    details: isInternal ? `Added internal admin note on ticket ${ticketId}` : `Replied to ticket ${ticketId}`,
  })

  return newMsg
}

// Analytics Metrics Helper
export function getDashboardMetrics() {
  const tickets = getStoredTickets()

  const total = tickets.length
  const open = tickets.filter((t) => t.status === TICKET_STATUS.OPEN).length
  const inProgress = tickets.filter((t) => t.status === TICKET_STATUS.IN_PROGRESS).length
  const waiting = tickets.filter((t) => t.status === TICKET_STATUS.WAITING_ON_CUSTOMER).length
  const resolved = tickets.filter((t) => t.status === TICKET_STATUS.RESOLVED || t.status === TICKET_STATUS.CLOSED).length
  const critical = tickets.filter((t) => t.priority === TICKET_PRIORITY.CRITICAL).length

  const categoryCounts = {}
  tickets.forEach((t) => {
    categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1
  })

  const priorityCounts = {}
  tickets.forEach((t) => {
    priorityCounts[t.priority] = (priorityCounts[t.priority] || 0) + 1
  })

  const agentCounts = {}
  tickets.forEach((t) => {
    const name = t.assignedAgentName || 'Unassigned'
    agentCounts[name] = (agentCounts[name] || 0) + 1
  })

  return {
    total,
    open,
    inProgress,
    waiting,
    resolved,
    critical,
    categoryCounts,
    priorityCounts,
    agentCounts,
  }
}
