import { useRef, useState } from 'react'
import type { AppStep, FormData } from '../types'
import { generateSignatureHTML } from '../utils/generateSignatureHTML'
import { formatPhone } from '../utils/formatters'
import { validateForm } from '../utils/validators'

const INITIAL_FORM_DATA: FormData = {
  nome: '',
  cargo: '',
  telefone: '',
  email: '',
}

export function useSignatureGenerator() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA)
  const [currentStep, setCurrentStep] = useState<AppStep>('form')
  const [signatureHTML, setSignatureHTML] = useState('')
  const timeoutRef = useRef<number | null>(null)

  const updateField = (field: keyof FormData, value: string) => {
    const nextValue = field === 'telefone' ? formatPhone(value) : value
    setFormData((prev) => ({
      ...prev,
      [field]: nextValue,
    }))
  }

  const submitForm = () => {
    if (Object.keys(validateForm(formData)).length > 0) {
      return
    }

    setCurrentStep('loading')

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = window.setTimeout(() => {
      setSignatureHTML(generateSignatureHTML(formData))
      setCurrentStep('preview')
    }, 1500)
  }

  const resetForm = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }

    setFormData(INITIAL_FORM_DATA)
    setSignatureHTML('')
    setCurrentStep('form')
  }

  return {
    formData,
    currentStep,
    signatureHTML,
    updateField,
    submitForm,
    resetForm,
  }
}
