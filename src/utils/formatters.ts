const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#039;',
}

export function formatPhone(value: string): string {
  const numbers = value.replace(/\D/g, '').slice(0, 13)

  if (numbers.length === 0) {
    return ''
  }

  if (numbers.length <= 2) {
    return `+${numbers}`
  }

  if (numbers.length <= 4) {
    return `+${numbers.slice(0, 2)} (${numbers.slice(2)}`
  }

  if (numbers.length <= 9) {
    return `+${numbers.slice(0, 2)} (${numbers.slice(2, 4)}) ${numbers.slice(4)}`
  }

  return `+${numbers.slice(0, 2)} (${numbers.slice(2, 4)}) ${numbers.slice(4, 9)}-${numbers.slice(9, 13)}`
}

export function sanitizeHTML(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char])
}

export function generateWhatsAppLink(phone: string): string {
  const numbers = phone.replace(/\D/g, '')
  return `https://wa.me/${numbers}`
}

export function generateEmailLink(email: string): string {
  return `mailto:${email}`
}
