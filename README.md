# AI-Powered Support Ticket Management System

React (Vite + Tailwind) frontend, Firebase Auth + Firestore backend, and a
Cloud Functions layer that calls an LLM to triage tickets.

## Stack
- **Frontend:** React 18, Vite, Tailwind CSS, React Router, Recharts, react-hot-toast
- **Backend:** Firebase Authentication, Firestore, Cloud Functions (Node 20)
- **AI:** Claude (Anthropic API) called server-side from `functions/src/ai/analyzeTicket.js`

## Project layout
```
src/
  components/   common/ (Sidebar, Navbar, Badge, LoadingSpinner, EmptyState)
                dashboard/ (StatsCard, ChartCard, RecentActivity)
                tickets/ (TicketCard, TicketList, TicketFilters, ConversationThread, AIRecommendationPanel)
  context/      AuthContext (session + role), ToastContext
  hooks/        useAuth, useTickets, useRole
  layouts/      AuthLayout, DashboardLayout
  pages/        auth/, customer/, agent/, admin/
  routes/       AppRoutes, ProtectedRoute, RoleRoute
  services/     firebase.js, authService, ticketService, aiService, userService
  utils/        constants.js (roles/status/priority enums + colors), formatters, validators
functions/
  src/index.js          analyzeTicket (callable) + onTicketCreated (trigger)
  src/ai/prompts.js      system/user prompt builders
  src/ai/ruleEngine.js    loads admin-configured rules from Firestore
  src/ai/analyzeTicket.js calls the LLM, validates + falls back safely
firestore.rules           role-based security rules
firestore.indexes.json    composite indexes for the filtered ticket queries
```

## Firestore schema
| Collection | Key fields |
|---|---|
| `users` | uid, email, displayName, role (`customer`\|`agent`\|`admin`), createdAt |
| `tickets` | subject, description, customerId, assignedAgentId, status, priority, category, aiRecommendationId, createdAt, updatedAt |
| `tickets/{id}/messages` | senderId, senderRole, message, isInternal, createdAt |
| `aiRecommendations` | ticketId, category, priority, summary, suggestedReply, nextAction, reasoning, status, reviewedBy |
| `adminAIRules` | name, condition, action, active |
| `activityLogs` | userId, action, targetType, targetId, details, timestamp |

## Setup
1. `npm install` at the project root, and `cd functions && npm install`.
2. Create a Firebase project, enable **Authentication (Email/Password)** and **Firestore**.
3. Copy `.env.example` to `.env` and fill in your Firebase web app config.
4. Set the LLM key for Cloud Functions (never in the frontend `.env`):
   ```
   firebase functions:secrets:set LLM_API_KEY
   ```
5. Deploy rules/indexes/functions: `firebase deploy --only firestore,functions`.
6. Run the frontend locally: `npm run dev`.

## Roles & access model
- **Customer:** self-registers, sees only their own tickets, can reply but not change status/priority/category/assignment.
- **Agent:** sees tickets assigned to them, can reply, add internal notes, change status, and accept/reject AI recommendations.
- **Admin:** sees everything, assigns tickets, overrides categories/priorities, configures AI rules, views analytics.

Enforcement is layered: `RoleRoute` gates UI navigation client-side, and
`firestore.rules` enforces the same boundaries server-side (the source of truth).

## Notes on the AI flow
1. Customer submits a ticket → `onTicketCreated` logs it to `activityLogs`.
2. The client (or an agent re-running it) calls the `analyzeTicket` callable function.
3. The function loads active `adminAIRules`, builds a prompt, calls Claude, and
   writes a doc to `aiRecommendations` + patches the ticket's `category`/`priority`.
4. Agents/admins see the recommendation in `AIRecommendationPanel` and can
   accept, reject, or override it — the human stays in control of the final decision.
