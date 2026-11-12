export function formatCurrency(value?: number | null): string {
  if (value === undefined || value === null || value === 0) {
    return 'Sob consulta'
  }
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatArea(m2?: number): string {
  if (!m2) return ''
  return `${m2} m²`
}

export const PROPERTY_TYPES = [
  { value: 'todos', label: 'Todos os tipos' },
  { value: 'casa', label: 'Casa' },
  { value: 'apartamento', label: 'Apartamento' },
  { value: 'cobertura', label: 'Cobertura' },
  { value: 'terreno', label: 'Terreno' },
  { value: 'comercial', label: 'Comercial' },
  { value: 'chacara', label: 'Chácara / Sítio' },
] as const

export const PROPERTY_STATUS = [
  {
    value: 'disponivel',
    label: 'Disponível',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    value: 'negociando',
    label: 'Em Negociação',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  { value: 'vendido', label: 'Vendido', color: 'bg-zinc-100 text-zinc-700 border-zinc-200' },
  {
    value: 'em_analise',
    label: 'Em Análise',
    color: 'bg-sky-100 text-sky-800 border-sky-200',
  },
] as const

export function getStatusBadge(status: string) {
  const found = PROPERTY_STATUS.find((s) => s.value === status)
  return (
    found || { value: status, label: status, color: 'bg-zinc-100 text-zinc-700 border-zinc-200' }
  )
}

export function getTypeLabel(type: string): string {
  const found = PROPERTY_TYPES.find((t) => t.value === type)
  return found ? found.label : type
}
