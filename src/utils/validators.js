export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateTicketForm({ subject, description }) {
  const errors = {}
  if (!subject || subject.trim().length < 5) {
    errors.subject = 'Subject must be at least 5 characters'
  }
  if (!description || description.trim().length < 20) {
    errors.description = 'Please describe the issue in at least 20 characters'
  }
  return { valid: Object.keys(errors).length === 0, errors }
}
