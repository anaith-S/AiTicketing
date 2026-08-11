import Anthropic from '@anthropic-ai/sdk'
import { buildSystemPrompt, buildUserPrompt } from './prompts.js'

// LLM_API_KEY is set via Cloud Functions environment config / secrets —
// NEVER hardcode it here and never expose it to the frontend.
const client = new Anthropic({ apiKey: process.env.LLM_API_KEY })

const FALLBACK = {
  category: 'uncategorized',
  priority: 'medium',
  summary: 'Unable to generate an AI summary at this time.',
  suggestedReply: 'Thanks for reaching out — a member of our support team will review your ticket shortly.',
  nextAction: 'Manual review required.',
  reasoning: 'AI analysis failed or returned an unparseable response; defaulted to a safe fallback.',
}

export async function analyzeTicketContent({ subject, description, rules }) {
  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 800,
      system: buildSystemPrompt(rules),
      messages: [{ role: 'user', content: buildUserPrompt({ subject, description }) }],
    })

    const textBlock = response.content.find((b) => b.type === 'text')
    const parsed = JSON.parse(textBlock.text.trim())

    // Defensive validation — never let a malformed LLM response corrupt ticket data
    const validPriorities = ['low', 'medium', 'high', 'critical']
    if (!validPriorities.includes(parsed.priority)) parsed.priority = 'medium'

    return { ...FALLBACK, ...parsed }
  } catch (err) {
    console.error('AI analysis failed:', err)
    return FALLBACK
  }
}
