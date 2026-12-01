import { Sunrise, Sunset, Moon, Sun, Clock } from 'lucide-react'

const ICONOS = { MORNING: Sunrise, AFTERNOON: Sunset, NIGHT: Moon, FULL_DAY: Sun } as const

/** Icono de tipo de turno (reemplaza los emojis): mañana, tarde, noche y día completo. */
export default function IconoTurno({ tipo, size = 20, className }: { tipo: string; size?: number; className?: string }) {
  const Icono = ICONOS[tipo as keyof typeof ICONOS] ?? Clock
  return <Icono size={size} className={className} aria-hidden="true" />
}
