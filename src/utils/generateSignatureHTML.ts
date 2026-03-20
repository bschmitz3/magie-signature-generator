import { SIGNATURE_ASSETS, WEBSITE_URL } from '../constants/assets'
import { SIGNATURE_TEMPLATE } from '../constants/signatureTemplate'
import type { FormData } from '../types'
import { generateEmailLink, generateWhatsAppLink, sanitizeHTML } from './formatters'

const MOBILE_ICON_IMG = `<img src="${SIGNATURE_ASSETS.iconMobile}" alt="" width="14" height="14" style="display: block; border: 0;" />`
const EMAIL_ICON_IMG = `<img src="${SIGNATURE_ASSETS.iconEmail}" alt="" width="14" height="14" style="display: block; border: 0;" />`
const WEB_ICON_IMG = `<img src="${SIGNATURE_ASSETS.iconWeb}" alt="" width="14" height="14" style="display: block; border: 0;" />`

export function generateSignatureHTML(data: FormData): string {
  const nome = sanitizeHTML(data.nome.trim())
  const cargo = sanitizeHTML(data.cargo.trim())
  const telefone = sanitizeHTML(data.telefone.trim())
  const email = sanitizeHTML(data.email.trim())

  const whatsappLink = generateWhatsAppLink(data.telefone)
  const emailLink = generateEmailLink(data.email.trim())

  return SIGNATURE_TEMPLATE
    .replace('https://i.ibb.co/tp96rvc3/logo-magie-horizontal-black.png', SIGNATURE_ASSETS.logo)
    .replace(
      '<img src="https://i.ibb.co/xSyq4GYV/mobile.png" alt="" width="12" height="12" style="display: block; border: 0;" />',
      MOBILE_ICON_IMG,
    )
    .replace(
      '<img src="https://i.ibb.co/Qxh02vJ/email.png" alt="" width="12" height="12" style="display: block; border: 0;" />',
      EMAIL_ICON_IMG,
    )
    .replace(
      '<img src="https://i.ibb.co/LDSDvMtW/web.png" alt="" width="12" height="12" style="display: block; border: 0;" />',
      WEB_ICON_IMG,
    )
    .replace('href="https://www.magie.com.br"', `href="${WEBSITE_URL}"`)
    .replace('{NOME}', nome)
    .replace('{CARGO}', cargo)
    .replace('{TELEFONE}', telefone)
    .replace('{EMAIL}', email)
    .replace('{WHATSAPP_LINK}', whatsappLink)
    .replace('{EMAIL_LINK}', emailLink)
}
