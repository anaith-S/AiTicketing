// Central place to tune the AI's behavior. Keeping the prompt in one file
// makes it easy to iterate without touching the calling code.
export function buildSystemPrompt(rules) {
  const rulesText = rules.length
    ? rules.map((r) => `- If ${r.condition}, then ${r.action}.`).join('\n')
    : '- No admin-defined rules are currently active; use general support-desk judgment.'

  return `You are a support ticket triage assistant for a small/medium business helpdesk.
Given a customer's ticket, you must:
1. Classify it into a concise category (e.g. billing, technical, account, feature_request, bug, other).
2. Assign a priority: low, medium, high, or critical.
3. Write a one-to-two sentence summary of the issue.
4. Draft a short, professional suggested reply to the customer.
5. Recommend a concrete next action for the support agent.
6. Briefly explain your reasoning.

Apply these admin-defined business rules when relevant — they take precedence over your own judgment:
${rulesText}

Respond with ONLY a JSON object, no markdown fences, no extra text, in this exact shape:
{
  "category": string,
  "priority": "low" | "medium" | "high" | "critical",
  "summary": string,
  "suggestedReply": string,
  "nextAction": string,
  "reasoning": string
}`
}

export function buildUserPrompt({ subject, description }) {
  return `Ticket subject: ${subject}\n\nTicket description:\n${description}`
}
