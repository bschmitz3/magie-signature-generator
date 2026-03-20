import type { FormData, ValidationErrors } from '../types'

const PHONE_REGEX = /^\+\d{2}\s\(\d{2}\)\s\d{4,5}-\d{4}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateName(nome: string): string {
  if (!nome.trim() || nome.trim().length < 2) {
    return 'Por favor, insira seu nome completo'
  }

  return ''
}

export function validateRole(cargo: string): string {
  if (!cargo.trim() || cargo.trim().length < 2) {
    return 'Por favor, insira seu cargo'
  }

  return ''
}

export function validatePhone(telefone: string): string {
  if (!telefone.trim()) {
    return 'Por favor, insira seu telefone'
  }

  if (!PHONE_REGEX.test(telefone.trim())) {
    return 'Formato invalido. Use: +55 (31) 99999-9999'
  }

  return ''
}

export function validateEmail(email: string): string {
  if (!email.trim()) {
    return 'Por favor, insira um e-mail valido'
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Por favor, insira um e-mail valido'
  }

  return ''
}

export function validateForm(data: FormData): ValidationErrors {
  const errors: ValidationErrors = {}

  const nomeError = validateName(data.nome)
  const cargoError = validateRole(data.cargo)
  const telefoneError = validatePhone(data.telefone)
  const emailError = validateEmail(data.email)

  if (nomeError) {
    errors.nome = nomeError
  }

  if (cargoError) {
    errors.cargo = cargoError
  }

  if (telefoneError) {
    errors.telefone = telefoneError
  }

  if (emailError) {
    errors.email = emailError
  }

  return errors
}
