import { Search, X } from 'lucide-react'
import { useState } from 'react'

interface SearchBarProps {
  placeholder?: string
  onSearch?: (query: string) => void
  value?: string
  onChange?: (value: string) => void
  className?: string
}

export default function SearchBar({
  placeholder = 'Search...',
  onSearch,
  value,
  onChange,
  className = '',
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState('')

  const currentValue = value !== undefined ? value : internalValue
  const setCurrentValue = onChange || setInternalValue

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch?.(currentValue)
  }

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
        <Search size={20} />
      </div>
      <input
        type="text"
        value={currentValue}
        onChange={(e) => setCurrentValue(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-10 py-3.5
          text-slate-800 placeholder:text-slate-400
          focus:outline-none focus:ring-2 focus:ring-medical-primary/20 focus:border-medical-primary
          transition-all duration-200 shadow-sm"
      />
      {currentValue && (
        <button
          type="button"
          onClick={() => setCurrentValue('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full
            bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </form>
  )
}
