import { ArrowLeft, Copy, Download } from 'lucide-react'
import { useRef, useState } from 'react'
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
    <div className="w-full max-w-lg mx-auto px-4 sm:px-6 py-6 sm:py-8 font-figtree">
      <h2 className="text-lg sm:text-xl text-center sm:text-left font-semibold text-[#1A1A1A]">
        Sua assinatura digital Magie está pronta!
      </h2>

      <div className="mt-6 border rounded-lg p-4 sm:p-6 overflow-x-auto border-gray-200 bg-white">
        <div className="min-w-[520px] sm:min-w-0" dangerouslySetInnerHTML={{ __html: signatureHTML }} />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 w-full mt-6 px-4 sm:px-0">
        <Button
          onClick={handleDownload}
          icon={Download}
          fullWidth
          className="flex-1 w-full h-auto py-3 px-4 sm:px-6"
        >
          Fazer download
        </Button>
        <Button
          onClick={handleCopy}
          icon={Copy}
          fullWidth
          className="flex-1 w-full h-auto py-3 px-4 sm:px-6"
        >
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

      <div className="mt-8 border-t border-[#E5E7EB] pt-4">
        <p className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-sm text-gray-500">
          <span>Feito com</span>
          <img src="/love.svg" alt="amor" className="h-4 w-4" />
          <span>usando</span>
          <img src="/slippers.svg" alt="chinelos" className="h-4 w-4" />
          <span>comendo</span>
          <img src="/grapes.svg" alt="uvas" className="h-4 w-4" />
        </p>
      </div>
    </div>
  )
}

export default SignaturePreview
