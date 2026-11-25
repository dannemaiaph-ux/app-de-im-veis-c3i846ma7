import React, { useEffect, useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
// Logotipo em alta resolução (arquivo original 1254x1254, sem resize/srcset):
// logotipo é identidade da marca e não deve passar pelo caminho otimizado do ImageOptimizer.
import iconeModelo from '@/assets/1254x1254px-icone-844e5.jpg'
import { Property, PropertyFilterOptions } from '@/types/property'
import { propertyService } from '@/services/propertyService'
import { PropertyCard } from '@/components/PropertyCard'
import { PropertyFilters } from '@/components/PropertyFilters'
import { Button } from '@/components/ui/button'
import { Building2, PlusCircle, Sparkles, AlertCircle, Home, CheckCircle2 } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { trackEvent } from '@/lib/tracking'
import { Seo } from '@/components/Seo'

export default function Index() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Parse filters from URL or default
  const filters: PropertyFilterOptions = useMemo(() => {
    return {
      search: searchParams.get('search') || '',
      type: (searchParams.get('type') as any) || 'todos',
      city: searchParams.get('city') || '',
      minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
      minBedrooms: searchParams.get('minBedrooms')
        ? Number(searchParams.get('minBedrooms'))
        : undefined,
      status: 'disponivel',
    }
  }, [searchParams])

  const loadProperties = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await propertyService.list(filters)
      setProperties(data)
    } catch (err: any) {
      console.error('Error fetching properties:', err)
      setError('Não foi possível carregar os imóveis no momento. Verifique sua conexão.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProperties()
  }, [filters])

  const handleFilterChange = (newFilters: PropertyFilterOptions) => {
    if (newFilters.type && newFilters.type !== 'todos') {
      trackEvent('Search', { search_type: 'tipo_imovel', search_term: newFilters.type })
    }
    if (newFilters.city) {
      trackEvent('Search', { search_type: 'cidade', search_term: newFilters.city })
    }
    const params = new URLSearchParams()
    if (newFilters.search) params.set('search', newFilters.search)
    if (newFilters.type && newFilters.type !== 'todos') params.set('type', newFilters.type)
    if (newFilters.city) params.set('city', newFilters.city)
    if (newFilters.minPrice) params.set('minPrice', String(newFilters.minPrice))
    if (newFilters.maxPrice) params.set('maxPrice', String(newFilters.maxPrice))
    if (newFilters.minBedrooms) params.set('minBedrooms', String(newFilters.minBedrooms))
    setSearchParams(params)
  }

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams())
  }

  return (
    <div className="space-y-10 pb-16">
      <Seo
        title="Imóveis à venda em Castanhal e Belém | Corretora MODELO"
        description="Casas, apartamentos, terrenos e salas comerciais à venda em Castanhal, Belém e região do Pará. Financiamento Caixa, curadoria e assessoria completa com a Corretora MODELO."
        path="/"
      />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/10 via-primary/5 to-background pt-12 pb-16 px-4 sm:px-6">
        <div className="container max-w-7xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-800 dark:text-cyan-300 border border-cyan-500/20 text-xs font-semibold tracking-wide uppercase shadow-xs">
            <img
              src={iconeModelo}
              alt="Ícone Corretora MODELO"
              width={16}
              height={16}
              className="h-4 w-4 rounded-xs object-contain"
              decoding="async"
            />
            Corretora MODELO — Imóveis e Investimentos
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-tight">
            Encontre o imóvel ideal ou invista com a{' '}
            <span className="text-primary bg-gradient-to-r from-primary via-cyan-700 to-cyan-600 bg-clip-text text-transparent">
              Corretora MODELO
            </span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            O portal oficial{' '}
            <strong className="text-foreground font-semibold">www.corretoramodelo.com</strong> com
            os melhores apartamentos, casas, coberturas, salas comerciais e lotes. Negocie
            diretamente com segurança e consultoria especializada.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg" className="shadow-md gap-2">
              <Link to="/anunciar">
                <PlusCircle className="h-5 w-5" />
                Anunciar Meu Imóvel
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="shadow-xs gap-2">
              <a href="#imoveis">
                <Building2 className="h-5 w-5 text-primary" />
                Explorar Catálogo
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-3 max-w-lg mx-auto pt-6 border-t border-border/50 text-center gap-4 text-xs sm:text-sm text-muted-foreground">
            <div>
              <span className="block font-bold text-foreground text-lg sm:text-xl">100%</span>
              <span>Gratuito para anunciar</span>
            </div>
            <div>
              <span className="block font-bold text-foreground text-lg sm:text-xl">Direto</span>
              <span>Com o proprietário</span>
            </div>
            <div>
              <span className="block font-bold text-foreground text-lg sm:text-xl">Rápido</span>
              <span>Mensagens no app</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Search + Listings */}
      <section
        id="imoveis"
        className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-20"
      >
        {/* Filter Bar */}
        <PropertyFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
          totalResults={properties.length}
        />

        {/* Listings Display */}
        {error ? (
          <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-center space-y-3">
            <AlertCircle className="h-8 w-8 text-destructive mx-auto" />
            <h3 className="font-semibold text-destructive">{error}</h3>
            <Button variant="outline" size="sm" onClick={loadProperties}>
              Tentar novamente
            </Button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-3 rounded-xl border p-4">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-2 pt-2">
                  <Skeleton className="h-8 w-1/4" />
                  <Skeleton className="h-8 w-1/4" />
                  <Skeleton className="h-8 w-1/4" />
                </div>
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="rounded-2xl border border-dashed p-12 text-center space-y-4 max-w-md mx-auto">
            <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
              <Building2 className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-semibold">Nenhum imóvel encontrado</h3>
              <p className="text-sm text-muted-foreground">
                Não encontramos anúncios correspondentes aos filtros selecionados. Tente ajustar os
                termos de busca ou limpar os filtros.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={handleResetFilters}>
                Limpar Filtros
              </Button>
              <Button asChild size="sm">
                <Link to="/anunciar">Seja o primeiro a anunciar</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* Sell CTA Banner */}
      <section className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-8 sm:p-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Tem um imóvel para vender?
            </h2>
            <p className="text-primary-foreground/90 max-w-xl text-sm sm:text-base">
              Publique seu anúncio em menos de 2 minutos com fotos e descrição completa. Receba
              mensagens diretas de pessoas interessadas no seu imóvel.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="font-semibold shadow-md shrink-0"
          >
            <Link to="/anunciar">Começar a Anunciar Agora</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
