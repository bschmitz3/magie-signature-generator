import { ArrowLeft, Copy, Download } from 'lucide-react'
import { useRef, useState } from 'react'
import { LOGO_LOCAL } from '../constants/assets'
import type { FormData } from '../types'
import Button from './Button'

interface SignaturePreviewProps {
  signatureHTML: string
  formData: FormData
  onReset: () => void
}

function SignaturePreview({ signatureHTML, formData, onReset }: SignaturePreviewProps) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        const blobHtml = new Blob([signatureHTML], { type: 'text/html' })
        const blobText = new Blob([signatureHTML], { type: 'text/plain' })
        const data = [new ClipboardItem({ 'text/html': blobHtml, 'text/plain': blobText })]
        await navigator.clipboard.write(data)
      } else {
        await navigator.clipboard.writeText(signatureHTML)
      }

      setCopied(true)

      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([signatureHTML], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const normalizedName = formData.nome.trim().toLowerCase().replace(/\s+/g, '-')
    const fileName = normalizedName
      ? `assinatura-magie-${normalizedName}.html`
      : 'assinatura-magie.html'

    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="w-full font-figtree">
      <h2 className="text-[18px] font-semibold text-[#1A1A1A]">
        Sua assinatura digital Magie está pronta!
      </h2>

      <div className="my-6 rounded-lg border border-gray-200 bg-white p-5">
        <div dangerouslySetInnerHTML={{ __html: signatureHTML }} />
      </div>

      <div className="flex flex-col items-stretch gap-4 sm:flex-row">
        <Button
          onClick={handleDownload}
          icon={Download}
          fullWidth
          className="min-w-[200px] flex-1"
        >
          Fazer download
        </Button>
        <Button onClick={handleCopy} icon={Copy} fullWidth className="min-w-[200px] flex-1">
          Copiar assinatura
        </Button>
      </div>

      {copied ? <p className="mt-3 text-sm font-medium text-[#22C55E]">Copiado!</p> : null}

      <button
        type="button"
        onClick={onReset}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#22C55E] transition-colors hover:text-[#16A34A]"
      >
        <ArrowLeft size={16} />
        Criar uma nova assinatura
      </button>

      <img
        src={LOGO_LOCAL}
        alt="Magie"
        className="mx-auto mt-6 h-6 w-auto opacity-40 grayscale"
      />
    </div>
  )
}

export default SignaturePreview
