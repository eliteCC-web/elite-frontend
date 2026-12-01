import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CampoProps extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string
  id: string
  error?: string
  /** Contenido a la derecha dentro del campo (por ejemplo, el botón de mostrar contraseña). */
  extremo?: ReactNode
}

/** Campo de formulario estándar: etiqueta visible, error asociado y alto táctil de 44 px. */
export default function Campo({ etiqueta, id, error, extremo, className, ...props }: CampoProps) {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">{etiqueta}</label>
      <div className="relative">
        <input
          id={id}
          name={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn('input', error && 'input-error', extremo && 'pr-12', className)}
          {...props}
        />
        {extremo && <div className="absolute inset-y-0 right-0 flex items-center">{extremo}</div>}
      </div>
      {error && <p id={`${id}-error`} className="form-error">{error}</p>}
    </div>
  )
}
