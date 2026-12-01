// components/ui/EmptyState.tsx
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

/** Estado vacío estándar: icono, un título, un mensaje útil y, si tiene sentido, una acción. */
export default function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-12 text-center',
        className
      )}
    >
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-neutral-500 shadow-soft ring-1 ring-neutral-200">
          <Icon size={24} aria-hidden="true" />
        </div>
      )}
      <h3 className="t-h3 text-neutral-900">{title}</h3>
      {description && <p className="t-small mt-1.5 max-w-sm">{description}</p>}
      {action && <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div>}
    </div>
  )
}
