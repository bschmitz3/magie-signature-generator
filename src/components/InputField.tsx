import type { LucideIcon } from 'lucide-react'

interface InputFieldProps {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  icon: LucideIcon
  error?: string
  type?: 'text' | 'email' | 'tel'
}

function InputField({
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  icon: Icon,
  error,
  type = 'text',
}: InputFieldProps) {
  return (
    <div className="w-full font-figtree">
      <label className="mb-2 block text-sm font-medium text-gray-500">{label}</label>

      <div className="relative">
        <Icon
          size={20}
          className={`pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 ${
            error ? 'text-red-500' : 'text-gray-400'
          }`}
        />

        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`h-[52px] w-full rounded-lg border bg-white py-3.5 pr-4 pl-12 text-base text-[#1A1A1A] transition-colors outline-none ${
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-[3px] focus:ring-red-100'
              : 'border-gray-300 focus:border-[#22C55E] focus:ring-[3px] focus:ring-green-100'
          }`}
        />
      </div>

      {error ? <p className="mt-1 text-sm text-red-500">{error}</p> : null}
    </div>
  )
}

export default InputField
