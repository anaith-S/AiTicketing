import { DEFAULT_ADMIN_AI_RULES, TICKET_PRIORITY } from '../utils/constants.js'
import { logActivity } from './activityService.js'

const LOCAL_STORAGE_RULES_KEY = 'support_ai_admin_rules'
const LOCAL_STORAGE_RECS_KEY = 'support_ai_recommendations'

// Load stored rules from LocalStorage + Defaults
export function getAdminAIRules() {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_RULES_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (err) {
    console.warn('Error loading AI rules from storage:', err)
  }
  // Initialize with defaults
  localStorage.setItem(LOCAL_STORAGE_RULES_KEY, JSON.stringify(DEFAULT_ADMIN_AI_RULES))
  return DEFAULT_ADMIN_AI_RULES
}

export function saveAdminAIRule(rule) {
  const currentRules = getAdminAIRules()
  let updatedRules = []
  if (rule.id) {
    updatedRules = currentRules.map((r) => (r.id === rule.id ? { ...r, ...rule, updatedAt: new Date().toISOString() } : r))
  } else {
    const newRule = {
      ...rule,
      id: 'rule-' + Date.now(),
      enabled: true,
      updatedAt: new Date().toISOString(),
    }
    updatedRules = [newRule, ...currentRules]
  }
  localStorage.setItem(LOCAL_STORAGE_RULES_KEY, JSON.stringify(updatedRules))
  logActivity({
    action: 'ai_rule_saved',
    targetType: 'ai_rule',
    targetId: rule.id || 'new',
    details: `Admin AI Rule "${rule.ruleName}" saved/updated. Priority target: ${rule.priority}`,
  })
  return updatedRules
}

export function deleteAdminAIRule(ruleId) {
  const currentRules = getAdminAIRules()
  const updatedRules = currentRules.filter((r) => r.id !== ruleId)
  localStorage.setItem(LOCAL_STORAGE_RULES_KEY, JSON.stringify(updatedRules))
  logActivity({
    action: 'ai_rule_deleted',
    targetType: 'ai_rule',
    targetId: ruleId,
    details: `Admin AI Rule deleted`,
  })
  return updatedRules
}

export function toggleAdminAIRule(ruleId) {
  const currentRules = getAdminAIRules()
  const updatedRules = currentRules.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r))
  localStorage.setItem(LOCAL_STORAGE_RULES_KEY, JSON.stringify(updatedRules))
  return updatedRules
}

// Stored AI Recommendations helper
function getStoredRecommendations() {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_RECS_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (err) {
    return {}
  }
}

function saveStoredRecommendations(recs) {
  localStorage.setItem(LOCAL_STORAGE_RECS_KEY, JSON.stringify(recs))
}

export function getRecommendation(recommendationId) {
  const recs = getStoredRecommendations()
  return recs[recommendationId] || null
}

export async function requestAIAnalysis(ticket) {
  const activeRules = getAdminAIRules().filter((r) => r.enabled)
  const subject = (ticket.subject || '').toLowerCase()
  const description = (ticket.description || '').toLowerCase()
  const customerType = ticket.customerType || 'Free'
  const text = `${subject} ${description}`

  let detectedCategory = ticket.category || 'Technical'
  let detectedPriority = TICKET_PRIORITY.LOW
  let matchedRule = null
  let reasoningPoints = []

  // 1. Evaluate Security threat first
  const securityKeywords = ['unauthorized', 'hacked', 'data leak', 'breach', 'vulnerability', 'exploit', 'compromised', 'suspicious login', 'security']
  const matchedSecurityKW = securityKeywords.filter((kw) => text.includes(kw))
  if (matchedSecurityKW.length > 0) {
    detectedCategory = 'Security'
    detectedPriority = TICKET_PRIORITY.CRITICAL
    reasoningPoints.push(`Security threat detected with keywords: [${matchedSecurityKW.join(', ')}]. Priority escalated to Critical per Security compliance standards.`)
  }

  // 2. Evaluate against Admin Configured Rules
  for (const rule of activeRules) {
    const matchesCustomer = rule.customerType === 'All' || rule.customerType === customerType
    const matchedKW = (rule.keywords || []).filter((kw) => text.includes(kw.toLowerCase()))

    if (matchesCustomer && matchedKW.length > 0) {
      matchedRule = rule
      if (!reasoningPoints.some((p) => p.includes(rule.ruleName))) {
        reasoningPoints.push(`Matched Admin Rule "${rule.ruleName}": Found keywords [${matchedKW.join(', ')}] for Customer Tier "${customerType}". Set Priority to "${rule.priority.toUpperCase()}" with ${rule.SLAHours}-hour SLA response target.`)
      }
      
      // Category alignment
      if (rule.category && rule.category !== 'Other') {
        detectedCategory = rule.category
      }

      // Priority calculation (Critical > High > Medium > Low)
      const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 }
      if (priorityOrder[rule.priority] > (priorityOrder[detectedPriority] || 0)) {
        detectedPriority = rule.priority
      }
    }
  }

  // 3. Fallback Heuristics if no explicit admin rule triggered
  if (reasoningPoints.length === 0) {
    if (customerType === 'Enterprise') {
      detectedPriority = TICKET_PRIORITY.HIGH
      reasoningPoints.push(`Customer is on Enterprise Tier ($1,000+/mo SLA), elevating base priority from Low to High.`)
    } else if (customerType === 'VIP') {
      detectedPriority = TICKET_PRIORITY.MEDIUM
      reasoningPoints.push(`Customer is on VIP Tier, setting base priority to Medium.`)
    } else {
      detectedPriority = ticket.priority || TICKET_PRIORITY.MEDIUM
      reasoningPoints.push(`Evaluated ticket content. No explicit critical admin keywords found. Applied standard ${detectedPriority.toUpperCase()} baseline priority.`)
    }

    // Category detection heuristic
    if (text.includes('billing') || text.includes('charge') || text.includes('invoice') || text.includes('card')) {
      detectedCategory = 'Billing'
    } else if (text.includes('refund') || text.includes('cancel')) {
      detectedCategory = 'Refund'
    } else if (text.includes('password') || text.includes('login') || text.includes('2fa') || text.includes('account')) {
      detectedCategory = 'Account'
    } else if (text.includes('feature') || text.includes('request') || text.includes('suggestion')) {
      detectedCategory = 'Feature Request'
    } else {
      detectedCategory = 'Technical'
    }
  }

  // 4. Generate AI Executive Summary
  const cleanDesc = ticket.description ? ticket.description.replace(/\n+/g, ' ').trim() : ''
  const shortDesc = cleanDesc.length > 140 ? cleanDesc.slice(0, 140) + '...' : cleanDesc
  const summary = `Customer (${ticket.customerName || ticket.customerEmail || 'User'} - ${customerType} tier) reports: "${ticket.subject}". ${shortDesc}`

  // 5. Generate AI Suggested Reply
  let suggestedReply = ''
  if (detectedCategory === 'Security') {
    suggestedReply = `Hello ${ticket.customerName || 'Valued Customer'},\n\nWe take security reports with top urgency. Our Security Engineering team has been immediately alerted to investigate possible unauthorized activity on your account. We have temporarily flagged your session log for audit.\n\nPlease rest assured we are reviewing this right now and will update you within the hour.`
  } else if (detectedCategory === 'Billing' || detectedCategory === 'Refund') {
    suggestedReply = `Hello ${ticket.customerName || 'Valued Customer'},\n\nThank you for reaching out to our Billing Team regarding your recent inquiry. I have retrieved your transaction logs and account tier (${customerType}). We are verifying the invoice details and will process any necessary adjustments or refunds promptly.\n\nPlease let us know if you have additional billing transaction IDs to attach.`
  } else if (detectedCategory === 'Technical') {
    suggestedReply = `Hello ${ticket.customerName || 'Valued Customer'},\n\nThank you for describing the technical issue with ${ticket.productModule || 'our platform'}. Our engineering team is looking into system diagnostics for your account. To assist us further, could you share the browser version or exact error timestamp if available?\n\nWe will follow up shortly with a resolution.`
  } else {
    suggestedReply = `Hello ${ticket.customerName || 'Valued Customer'},\n\nThank you for bringing this to our attention. Our support team is actively reviewing your request regarding "${ticket.subject}" and will respond with next steps as soon as possible.`
  }

  // 6. Generate AI Next Action Suggestion
  let nextAction = ''
  if (detectedPriority === TICKET_PRIORITY.CRITICAL) {
    nextAction = 'Immediate Action: Escalated to On-Call Security Lead & Lead Engineer. Check security audit logs immediately.'
  } else if (detectedPriority === TICKET_PRIORITY.HIGH) {
    nextAction = 'Action Required: Assign to Senior Support Specialist. Respond within 2-4 hours SLA target.'
  } else if (detectedCategory === 'Billing' || detectedCategory === 'Refund') {
    nextAction = 'Action Required: Verify transaction record in Billing Admin Portal and confirm refund eligibility.'
  } else {
    nextAction = 'Standard Action: Review error logs and follow up with customer to confirm resolution.'
  }

  const recId = 'rec-' + Date.now()
  const recObj = {
    id: recId,
    ticketId: ticket.id,
    category: detectedCategory,
    priority: detectedPriority,
    summary,
    suggestedReply,
    nextAction,
    reasoning: reasoningPoints.join(' '),
    matchedRule: matchedRule ? matchedRule.ruleName : 'Standard AI Heuristic',
    status: 'pending',
    createdAt: new Date().toISOString(),
  }

  // Save recommendation
  const recs = getStoredRecommendations()
  recs[recId] = recObj
  saveStoredRecommendations(recs)

  logActivity({
    action: 'ai_analysis_generated',
    targetType: 'ticket',
    targetId: ticket.id,
    details: `AI assigned Category: "${detectedCategory}", Priority: "${detectedPriority.toUpperCase()}". Reasoning: ${recObj.reasoning.slice(0, 100)}...`,
  })

  return recObj
}

export function reviewRecommendation(recommendationId, { decision, reviewedBy, overrideFields = null }) {
  const recs = getStoredRecommendations()
  if (recs[recommendationId]) {
    recs[recommendationId] = {
      ...recs[recommendationId],
      status: decision, // 'accepted' | 'rejected' | 'overridden'
      reviewedBy,
      reviewedAt: new Date().toISOString(),
      overrideFields,
    }
    saveStoredRecommendations(recs)

    logActivity({
      action: `ai_suggestion_${decision}`,
      targetType: 'ai_recommendation',
      targetId: recommendationId,
      details: `AI Recommendation ${decision} by ${reviewedBy || 'Agent'}.`,
    })
  }
  return recs[recommendationId]
}
