import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  icon?: LucideIcon
  fullWidth?: boolean
  className?: string
}

function Button({
  children,
  onClick,
  disabled = false,
  icon: Icon,
  fullWidth = false,
  className = '',
}: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-[52px] items-center justify-center gap-2 rounded-lg px-6 font-figtree text-base font-semibold text-white transition-colors ${
        fullWidth ? 'w-full' : ''
      } ${
        disabled
          ? 'cursor-not-allowed bg-gray-200 text-gray-400'
          : 'bg-[#22C55E] hover:bg-[#16A34A]'
      } ${className}`}
    >
      {Icon ? <Icon size={20} className="shrink-0" /> : null}
      <span className="whitespace-nowrap">{children}</span>
    </button>
  )
}

export default Button
