import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddings = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
}

export default function Card({
  children,
  className = '',
  onClick,
  hover = true,
  padding = 'md',
}: CardProps) {
  return (
    <motion.div
      whileHover={hover && onClick ? { y: -2, scale: 1.01 } : undefined}
      whileTap={onClick ? { scale: 0.99 } : undefined}
      onClick={onClick}
      className={`
        bg-white rounded-2xl shadow-card
        ${paddings[padding]}
        ${onClick ? 'cursor-pointer' : ''}
        ${hover && onClick ? 'card-hover' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
