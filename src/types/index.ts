export interface FormData {
  nome: string
  cargo: string
  telefone: string
  email: string
}

export interface ValidationErrors {
  nome?: string
  cargo?: string
  telefone?: string
  email?: string
}

export type AppStep = 'form' | 'loading' | 'preview'
