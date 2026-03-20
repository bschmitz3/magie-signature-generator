import { Briefcase, Mail, Smartphone, User } from 'lucide-react'
import { useMemo, useState } from 'react'
import { LOGO_LOCAL } from '../constants/assets'
import type { FormData } from '../types'
import { validateForm } from '../utils/validators'
import Button from './Button'
import InputField from './InputField'

interface SignatureFormProps {
  formData: FormData
  updateField: (field: keyof FormData, value: string) => void
  onSubmit: () => void
}

function SignatureForm({ formData, updateField, onSubmit }: SignatureFormProps) {
  const [touched, setTouched] = useState<Record<keyof FormData, boolean>>({
    nome: false,
    cargo: false,
    telefone: false,
    email: false,
  })
  const [submitAttempted, setSubmitAttempted] = useState(false)

  const errors = useMemo(() => validateForm(formData), [formData])

  const isFormValid = useMemo(() => {
    return Object.keys(errors).length === 0
  }, [errors])

  const handleBlur = (field: keyof FormData) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }))
  }

  const handleSubmit = () => {
    setSubmitAttempted(true)

    if (!isFormValid) {
      return
    }

    onSubmit()
  }

  const getVisibleError = (field: keyof FormData) => {
    if (!errors[field]) {
      return undefined
    }

    return touched[field] || submitAttempted ? errors[field] : undefined
  }

  return (
    <div className="w-full font-figtree">
      <img src={LOGO_LOCAL} alt="Magie" className="mb-8 h-auto w-[120px]" />

      <h1 className="mb-6 text-2xl font-extrabold tracking-[-0.02em] text-[#1A1A1A]">
        GERADOR DE ASSINATURA
      </h1>

      <div className="space-y-5">
        <InputField
          label="Nome completo"
          placeholder="Nome completo"
          value={formData.nome}
          onChange={(value) => updateField('nome', value)}
          onBlur={() => handleBlur('nome')}
          icon={User}
          error={getVisibleError('nome')}
        />

        <InputField
          label="Cargo"
          placeholder="Cargo"
          value={formData.cargo}
          onChange={(value) => updateField('cargo', value)}
          onBlur={() => handleBlur('cargo')}
          icon={Briefcase}
          error={getVisibleError('cargo')}
        />

        <InputField
          label="Numero de telefone"
          placeholder="+55 (31) 99999-9999"
          value={formData.telefone}
          onChange={(value) => updateField('telefone', value)}
          onBlur={() => handleBlur('telefone')}
          icon={Smartphone}
          type="tel"
          error={getVisibleError('telefone')}
        />

        <InputField
          label="E-mail profissional"
          placeholder="email@magie.com.br"
          value={formData.email}
          onChange={(value) => updateField('email', value)}
          onBlur={() => handleBlur('email')}
          icon={Mail}
          type="email"
          error={getVisibleError('email')}
        />
      </div>

      <div className="mt-8">
        <Button onClick={handleSubmit} disabled={!isFormValid} fullWidth>
          Gerar Assinatura
        </Button>
      </div>
    </div>
  )
}

export default SignatureForm
