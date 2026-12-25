import { siteConfig } from '@/data/siteConfig'

/**
 * Builds a clean WhatsApp click-to-chat URL with an optional custom message.
 */
export function buildWhatsAppUrl(message = siteConfig.contact.whatsappDefaultMessage) {
  const base = `https://wa.me/${siteConfig.contact.whatsappNumber}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

/**
 * Builds a structured consultation inquiry message for WhatsApp from booking form values.
 */
export function buildBookingWhatsAppUrl(data = {}) {
  const lines = ['Namaste Neeti, I would like to book a nutrition consultation.']

  if (data.name?.trim()) lines.push(`Name: ${data.name.trim()}`)
  if (data.phone?.trim()) lines.push(`Phone: ${data.phone.trim()}`)
  if (data.email?.trim()) lines.push(`Email: ${data.email.trim()}`)
  if (data.concern) lines.push(`Concern: ${data.concern}`)
  if (data.consultationMode) lines.push(`Mode: ${data.consultationMode}`)
  if (data.preferredDate) lines.push(`Preferred Date: ${data.preferredDate}`)
  if (data.preferredTime) lines.push(`Preferred Time: ${data.preferredTime}`)
  if (data.notes?.trim()) lines.push(`Notes: ${data.notes.trim()}`)

  return buildWhatsAppUrl(lines.join('\n'))
}
