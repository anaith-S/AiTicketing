export const ROLES = {
  CUSTOMER: 'customer',
  AGENT: 'agent',
  ADMIN: 'admin',
}

export const CUSTOMER_TIERS = {
  FREE: 'Free',
  PAID: 'Paid',
  VIP: 'VIP',
  ENTERPRISE: 'Enterprise',
}

export const TICKET_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  WAITING_ON_CUSTOMER: 'waiting_on_customer',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
}

export const TICKET_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
}

export const TICKET_CATEGORIES = [
  'Security',
  'Billing',
  'Technical',
  'Account',
  'Refund',
  'Feature Request',
  'Other',
]

export const PRODUCT_MODULES = [
  'Authentication & Access',
  'Payment Gateway & Billing',
  'API & Webhooks',
  'Dashboard & UI',
  'Mobile App',
  'Database Sync',
  'General Inquiry',
]

export const AI_RECOMMENDATION_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  OVERRIDDEN: 'overridden',
}

export const STATUS_LABELS = {
  [TICKET_STATUS.OPEN]: 'Open',
  [TICKET_STATUS.IN_PROGRESS]: 'In Progress',
  [TICKET_STATUS.WAITING_ON_CUSTOMER]: 'Waiting for Customer',
  [TICKET_STATUS.RESOLVED]: 'Resolved',
  [TICKET_STATUS.CLOSED]: 'Closed',
}

export const PRIORITY_LABELS = {
  [TICKET_PRIORITY.LOW]: 'Low',
  [TICKET_PRIORITY.MEDIUM]: 'Medium',
  [TICKET_PRIORITY.HIGH]: 'High',
  [TICKET_PRIORITY.CRITICAL]: 'Critical',
}

export const PRIORITY_COLORS = {
  [TICKET_PRIORITY.LOW]: 'bg-slate-100 text-slate-700 border-slate-300',
  [TICKET_PRIORITY.MEDIUM]: 'bg-blue-100 text-blue-800 border-blue-300',
  [TICKET_PRIORITY.HIGH]: 'bg-amber-100 text-amber-800 border-amber-300',
  [TICKET_PRIORITY.CRITICAL]: 'bg-red-100 text-red-800 border-red-300 animate-pulse',
}

export const STATUS_COLORS = {
  [TICKET_STATUS.OPEN]: 'bg-sky-100 text-sky-800 border-sky-300',
  [TICKET_STATUS.IN_PROGRESS]: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  [TICKET_STATUS.WAITING_ON_CUSTOMER]: 'bg-purple-100 text-purple-800 border-purple-300',
  [TICKET_STATUS.RESOLVED]: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  [TICKET_STATUS.CLOSED]: 'bg-gray-200 text-gray-700 border-gray-300',
}

export const DEFAULT_ADMIN_AI_RULES = [
  {
    id: 'rule-security-01',
    ruleName: 'Security & Compliance Threat Detection',
    priority: TICKET_PRIORITY.CRITICAL,
    category: 'Security',
    customerType: 'All',
    keywords: ['unauthorized', 'hacked', 'data leak', 'breach', 'vulnerability', 'exploit', 'compromised', 'suspicious login'],
    sentiment: 'Any',
    securityRisk: true,
    businessImpact: 'High',
    SLAHours: 1,
    enabled: true,
    description: 'Auto-flags potential security breaches or unauthorized access as Critical priority with 1-hour SLA target.',
  },
  {
    id: 'rule-enterprise-outage',
    ruleName: 'Enterprise System Outage / Down Alert',
    priority: TICKET_PRIORITY.CRITICAL,
    category: 'Technical',
    customerType: 'Enterprise',
    keywords: ['down', 'outage', 'crash', '500 error', 'unreachable', 'system unavailable', 'revenue loss'],
    sentiment: 'Frustrated',
    securityRisk: false,
    businessImpact: 'High',
    SLAHours: 2,
    enabled: true,
    description: 'Enterprise tier reports mentioning system downtime or crashes are escalated to Critical.',
  },
  {
    id: 'rule-vip-billing',
    ruleName: 'VIP Customer Billing Escalation',
    priority: TICKET_PRIORITY.HIGH,
    category: 'Billing',
    customerType: 'VIP',
    keywords: ['charge', 'overcharge', 'invoice', 'payment failed', 'credit card', 'stripe', 'refund'],
    sentiment: 'Any',
    securityRisk: false,
    businessImpact: 'Medium',
    SLAHours: 4,
    enabled: true,
    description: 'VIP billing issues escalated to High priority with 4-hour SLA.',
  },
  {
    id: 'rule-refund-request',
    ruleName: 'Refund & Chargeback Mitigation',
    priority: TICKET_PRIORITY.HIGH,
    category: 'Refund',
    customerType: 'All',
    keywords: ['chargeback', 'dispute', 'money back', 'cancel subscription', 'fraudulent charge'],
    sentiment: 'Frustrated',
    securityRisk: false,
    businessImpact: 'High',
    SLAHours: 4,
    enabled: true,
    description: 'Disputes or refund demands with frustrated sentiment set to High priority.',
  },
]

export const DEMO_USERS = [
  {
    uid: 'customer-enterprise-01',
    email: 'alex.enterprise@acme.com',
    displayName: 'Alex Mercer (Acme Corp)',
    role: ROLES.CUSTOMER,
    customerType: CUSTOMER_TIERS.ENTERPRISE,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  },
  {
    uid: 'customer-vip-02',
    email: 'sarah.vip@techcorp.io',
    displayName: 'Sarah Connor (TechCorp)',
    role: ROLES.CUSTOMER,
    customerType: CUSTOMER_TIERS.VIP,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  },
  {
    uid: 'customer-free-03',
    email: 'john.free@gmail.com',
    displayName: 'John Doe (Personal)',
    role: ROLES.CUSTOMER,
    customerType: CUSTOMER_TIERS.FREE,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  {
    uid: 'agent-tier2-01',
    email: 'david.agent@support.com',
    displayName: 'David Miller (Support Agent)',
    role: ROLES.AGENT,
    customerType: 'N/A',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  },
  {
    uid: 'admin-lead-01',
    email: 'admin.lead@company.com',
    displayName: 'Elena Rostova (Admin)',
    role: ROLES.ADMIN,
    customerType: 'N/A',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
  },
]

