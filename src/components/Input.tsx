import { LucideIcon } from 'lucide-react'
import { forwardRef } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: LucideIcon
  iconRight?: LucideIcon
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon: Icon, iconRight: IconRight, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-700 mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Icon size={20} />
            </div>
          )}
          <input
            ref={ref}
            className={`
              w-full bg-slate-50 border border-slate-200 rounded-xl
              ${Icon ? 'pl-12' : 'pl-4'}
              ${IconRight ? 'pr-12' : 'pr-4'}
              py-3.5 text-slate-800 placeholder:text-slate-400
              focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary
              transition-all duration-200
              ${className}
            `}
            {...props}
          />
          {IconRight && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
              <IconRight size={20} />
            </div>
          )}
        </div>
        {error && (
          <p className="mt-1.5 text-sm text-medical-danger">{error}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
