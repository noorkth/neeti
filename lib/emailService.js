/**
 * Client fetch wrapper for the Next.js Route Handler (/api/send-email).
 * Throws RateLimitError with .retryAfter (Unix ms) on HTTP 429.
 */

export class RateLimitError extends Error {
  constructor(retryAfter) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
}

export async function sendConsultationEmail(formData) {
  const response = await fetch('/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })

  if (response.status === 429) {
    const body = await response.json().catch(() => ({}))
    throw new RateLimitError(body.retryAfter ?? Date.now() + 60 * 60 * 1000)
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err.error || 'Failed to send consultation request')
  }

  return response.json()
}
