import { setGlobalOptions } from 'firebase-functions/v2'
import { onCall, HttpsError } from 'firebase-functions/v2/https'
import { onDocumentCreated } from 'firebase-functions/v2/firestore'
import { initializeApp } from 'firebase-admin/app'
import { getFirestore, FieldValue } from 'firebase-admin/firestore'
import { analyzeTicketContent } from './ai/analyzeTicket.js'
import { loadActiveRules } from './ai/ruleEngine.js'

initializeApp()
setGlobalOptions({ maxInstances: 10 })

const db = getFirestore()

// --- Callable: triggered from the client right after ticket creation, or
// manually re-run by an agent/admin from the ticket detail view. ------------
export const analyzeTicket = onCall(async (request) => {
  const { ticketId } = request.data
  if (!request.auth) throw new HttpsError('unauthenticated', 'Sign-in required')
  if (!ticketId) throw new HttpsError('invalid-argument', 'ticketId is required')

  const ticketSnap = await db.collection('tickets').doc(ticketId).get()
  if (!ticketSnap.exists) throw new HttpsError('not-found', 'Ticket not found')
  const ticket = ticketSnap.data()

  const rules = await loadActiveRules(db)
  const analysis = await analyzeTicketContent({
    subject: ticket.subject,
    description: ticket.description,
    rules,
  })

  const recRef = await db.collection('aiRecommendations').add({
    ticketId,
    category: analysis.category,
    priority: analysis.priority,
    summary: analysis.summary,
    suggestedReply: analysis.suggestedReply,
    nextAction: analysis.nextAction,
    reasoning: analysis.reasoning,
    status: 'pending',
    createdAt: FieldValue.serverTimestamp(),
  })

  await db.collection('tickets').doc(ticketId).update({
    aiRecommendationId: recRef.id,
    category: analysis.category,
    priority: analysis.priority,
    updatedAt: FieldValue.serverTimestamp(),
  })

  await db.collection('activityLogs').add({
    userId: request.auth.uid,
    action: 'ai_analysis_requested',
    targetType: 'ticket',
    targetId: ticketId,
    details: `AI analysis generated for "${ticket.subject}"`,
    timestamp: FieldValue.serverTimestamp(),
  })

  return { recommendationId: recRef.id, ...analysis }
})

// --- Background trigger: log every new ticket for the activity feed. -------
export const onTicketCreated = onDocumentCreated('tickets/{ticketId}', async (event) => {
  const ticket = event.data.data()
  await db.collection('activityLogs').add({
    userId: ticket.customerId,
    action: 'ticket_created',
    targetType: 'ticket',
    targetId: event.params.ticketId,
    details: `New ticket: "${ticket.subject}"`,
    timestamp: FieldValue.serverTimestamp(),
  })
})
