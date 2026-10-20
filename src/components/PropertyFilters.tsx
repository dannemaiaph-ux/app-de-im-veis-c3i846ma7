import React from 'react'
import { PropertyFilterOptions, PropertyType } from '@/types/property'
import { PROPERTY_TYPES } from '@/lib/formatters'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, RotateCcw, SlidersHorizontal, MapPin } from 'lucide-react'

interface PropertyFiltersProps {
  filters: PropertyFilterOptions
  onChange: (filters: PropertyFilterOptions) => void
  onReset: () => void
  totalResults: number
}

export const PropertyFilters: React.FC<PropertyFiltersProps> = ({
  filters,
  onChange,
  onReset,
  totalResults,
}) => {
  const handleTypeChange = (val: string) => {
    onChange({ ...filters, type: val as PropertyType | 'todos' })
  }

  const handlePriceRange = (val: string) => {
    if (val === 'todos') {
      onChange({ ...filters, minPrice: undefined, maxPrice: undefined })
    } else if (val === 'ate300k') {
      onChange({ ...filters, minPrice: undefined, maxPrice: 300000 })
    } else if (val === '300k-700k') {
      onChange({ ...filters, minPrice: 300000, maxPrice: 700000 })
    } else if (val === '700k-1.5m') {
      onChange({ ...filters, minPrice: 700000, maxPrice: 1500000 })
    } else if (val === 'acima1.5m') {
      onChange({ ...filters, minPrice: 1500000, maxPrice: undefined })
    }
  }

  const getPriceValue = () => {
    if (!filters.minPrice && !filters.maxPrice) return 'todos'
    if (!filters.minPrice && filters.maxPrice === 300000) return 'ate300k'
    if (filters.minPrice === 300000 && filters.maxPrice === 700000) return '300k-700k'
    if (filters.minPrice === 700000 && filters.maxPrice === 1500000) return '700k-1.5m'
    if (filters.minPrice === 1500000) return 'acima1.5m'
    return 'todos'
  }

  const handleBedrooms = (val: string) => {
    const n = val === 'todos' ? undefined : parseInt(val, 10)
    onChange({ ...filters, minBedrooms: n })
  }

  return (
    <div className="bg-card rounded-2xl p-4 sm:p-6 shadow-sm border space-y-4">
      {/* Search Input Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar por bairro, condomínio ou palavra-chave..."
            value={filters.search || ''}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            className="pl-10 h-11 bg-background"
          />
        </div>

        <div className="md:col-span-3 relative">
          <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Cidade (ex: São Paulo, Santos)"
            value={filters.city || ''}
            onChange={(e) => onChange({ ...filters, city: e.target.value })}
            className="pl-10 h-11 bg-background"
          />
        </div>

        <div className="md:col-span-2">
          <Select value={filters.type || 'todos'} onValueChange={handleTypeChange}>
            <SelectTrigger className="h-11 bg-background">
              <SelectValue placeholder="Tipo de imóvel" />
            </SelectTrigger>
            <SelectContent>
              {PROPERTY_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-2">
          <Select value={getPriceValue()} onValueChange={handlePriceRange}>
            <SelectTrigger className="h-11 bg-background">
              <SelectValue placeholder="Faixa de preço" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Qualquer valor</SelectItem>
              <SelectItem value="ate300k">Até R$ 300 mil</SelectItem>
              <SelectItem value="300k-700k">R$ 300k a 700k</SelectItem>
              <SelectItem value="700k-1.5m">R$ 700k a 1.5 mi</SelectItem>
              <SelectItem value="acima1.5m">Acima de R$ 1.5 mi</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Quick Type Pills and Extra Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t text-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground font-medium mr-1 flex items-center gap-1">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filtros rápidos:
          </span>
          {PROPERTY_TYPES.map((t) => {
            const isSelected = (filters.type || 'todos') === t.value
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => handleTypeChange(t.value)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>Quartos:</span>
            <Select
              value={filters.minBedrooms ? String(filters.minBedrooms) : 'todos'}
              onValueChange={handleBedrooms}
            >
              <SelectTrigger className="h-8 w-24 text-xs bg-background">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="1">1+ qtos</SelectItem>
                <SelectItem value="2">2+ qtos</SelectItem>
                <SelectItem value="3">3+ qtos</SelectItem>
                <SelectItem value="4">4+ qtos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-8 text-xs text-muted-foreground hover:text-foreground gap-1"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Limpar
          </Button>
        </div>
      </div>

      <div className="text-xs text-muted-foreground">
        Mostrando <span className="font-semibold text-foreground">{totalResults}</span> imóvel(is)
        encontrado(s)
      </div>
    </div>
  )
}
