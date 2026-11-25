import pb from '@/lib/pocketbase/client'
import { Property, PropertyFilterOptions } from '@/types/property'
import fachadaImg from '@/assets/fachada-torres-59cd5.png'
import academiaImg from '@/assets/academia-equipada-a6755.png'
import churrasqueiraImg from '@/assets/churrasqueira-60818.png'
import varandaPiscinaImg from '@/assets/vista-da-sacda-6c4b7.png'
import salaoFestasImg from '@/assets/espaco-gourmet-6850e.png'
import piscinaQuadraImg from '@/assets/piscina-adulto-infantil-8cdfa.png'
import japimFachadaImg from '@/assets/japim21-c5c70.jpeg'
import japimFachadaAntigaImg from '@/assets/casajapim2-c9c6b.jpeg'
import japimEntradaImg from '@/assets/japim6-04f0e.jpeg'
import japimSalaImg from '@/assets/casajapim3-4ccf7.jpeg'
import japimBancadaImg from '@/assets/japim4-e7144.jpeg'
import japimQuartoImg from '@/assets/japim15-dd9b7.jpeg'
import japimQuartoExtraImg from '@/assets/japim11-6d3b0.jpeg'
import japimServicoImg from '@/assets/japim9-c8f77.jpeg'
import japimAreaExternaImg from '@/assets/casajapim1-eb617.jpeg'
import novoEstrelaFachadaImg from '@/assets/casa-venda-n.estrela-f5278.png'
import novoEstrelaInteriorImg from '@/assets/2-9d181.png'
import novoEstrelaVarandaImg from '@/assets/3-be5e6.png'
import novoEstrelaCozinhaImg from '@/assets/4-b0be2.png'
import novoEstrelaVaranda2Img from '@/assets/5-bb0e1.png'
import novoEstrelaTanqueImg from '@/assets/6-c78c3.png'
import monteCarloCapaImg from '@/assets/1-dfe79.png'
import monteCarloPortariaImg from '@/assets/3-d7f5e.png'
import monteCarloFichaImg from '@/assets/5-fbe72.png'
import monteCarloCarWashImg from '@/assets/6-cf599.png'
import monteCarloBarMolhadoImg from '@/assets/7-13d48.png'
import monteCarloAquaPlayImg from '@/assets/8-7a7d2.png'
import monteCarloPiscinaImg from '@/assets/9-2e1f3.png'
import monteCarloPiscinaCasasImg from '@/assets/10-50c86.png'
import vilaBelaFachadaImg from '@/assets/casasales03-538d2.jpeg'
import vilaBelaCozinhaImg from '@/assets/casaantonio-9a079.jpeg'
import vilaBelaAreaExternaImg from '@/assets/casasales04-8cca8.jpeg'

// Mapa de imagens reais estáticas salvas no projeto
const LOCAL_IMAGES_MAP: Record<string, string> = {
  'monte-carlo-capa': monteCarloCapaImg,
  'monte-carlo-portaria': monteCarloPortariaImg,
  'monte-carlo-ficha': monteCarloFichaImg,
  'monte-carlo-carwash': monteCarloCarWashImg,
  'monte-carlo-barmolhado': monteCarloBarMolhadoImg,
  'monte-carlo-aquaplay': monteCarloAquaPlayImg,
  'monte-carlo-piscina': monteCarloPiscinaImg,
  'monte-carlo-piscina-casas': monteCarloPiscinaCasasImg,
  '9-2e1f3.png': monteCarloPiscinaImg,
  '10-50c86.png': monteCarloPiscinaCasasImg,
  '6-cf599.png': monteCarloCarWashImg,
  '7-13d48.png': monteCarloBarMolhadoImg,
  '8-7a7d2.png': monteCarloAquaPlayImg,
  '1-dfe79.png': monteCarloCapaImg,
  '3-d7f5e.png': monteCarloPortariaImg,
  '5-fbe72.png': monteCarloFichaImg,
  'novo-estrela-fachada': novoEstrelaFachadaImg,
  'novo-estrela-interior': novoEstrelaInteriorImg,
  'novo-estrela-varanda': novoEstrelaVarandaImg,
  'novo-estrela-cozinha': novoEstrelaCozinhaImg,
  'novo-estrela-varanda-2': novoEstrelaVaranda2Img,
  'novo-estrela-tanque': novoEstrelaTanqueImg,
  '4-b0be2.png': novoEstrelaCozinhaImg,
  '5-bb0e1.png': novoEstrelaVaranda2Img,
  '6-c78c3.png': novoEstrelaTanqueImg,
  'casa-venda-n.estrela-f5278.png': novoEstrelaFachadaImg,
  '2-9d181.png': novoEstrelaInteriorImg,
  '3-be5e6.png': novoEstrelaVarandaImg,
  'foz-fachada': fachadaImg,
  'foz-academia': academiaImg,
  'foz-churrasqueira': churrasqueiraImg,
  'foz-varanda-piscina': varandaPiscinaImg,
  'foz-salao-festas': salaoFestasImg,
  'foz-piscina-quadra': piscinaQuadraImg,
  'fachada-torres-59cd5.png': fachadaImg,
  'academia-equipada-a6755.png': academiaImg,
  'churrasqueira-60818.png': churrasqueiraImg,
  'vista-da-sacda-6c4b7.png': varandaPiscinaImg,
  'espaco-gourmet-6850e.png': salaoFestasImg,
  'piscina-adulto-infantil-8cdfa.png': piscinaQuadraImg,
  'japim-fachada': japimFachadaImg,
  'japim-fachada-antiga': japimFachadaAntigaImg,
  'japim-entrada': japimEntradaImg,
  'japim-sala': japimSalaImg,
  'japim-bancada': japimBancadaImg,
  'japim-quarto': japimQuartoImg,
  'japim-quarto-2': japimQuartoExtraImg,
  'japim-quarto-extra': japimQuartoExtraImg,
  'japim-servico': japimServicoImg,
  'japim-area-externa': japimAreaExternaImg,
  'casajapim2-c9c6b.jpeg': japimFachadaAntigaImg,
  'japim21-c5c70.jpeg': japimFachadaImg,
  'japim6-04f0e.jpeg': japimEntradaImg,
  'casajapim3-4ccf7.jpeg': japimSalaImg,
  'japim4-e7144.jpeg': japimBancadaImg,
  'japim15-dd9b7.jpeg': japimQuartoImg,
  'japim11-6d3b0.jpeg': japimQuartoExtraImg,
  'japim9-c8f77.jpeg': japimServicoImg,
  'casajapim1-eb617.jpeg': japimAreaExternaImg,
  // Fotos reais do Residencial Vila Bela (Bairro Sales Jardins, Castanhal)
  'vila-bela-fachada': vilaBelaFachadaImg,
  'vila-bela-cozinha': vilaBelaCozinhaImg,
  'vila-bela-area-externa': vilaBelaAreaExternaImg,
  'vila-bela-placeholder': vilaBelaFachadaImg,
  'vila-bela-1': vilaBelaFachadaImg,
  'vila-bela-2': vilaBelaCozinhaImg,
  'vila-bela-3': vilaBelaAreaExternaImg,
}

function resolveImageItem(property: Property, imageKey: string): string {
  if (!imageKey) return ''
  // 1. Chave ou arquivo mapeado localmente
  if (LOCAL_IMAGES_MAP[imageKey]) {
    return LOCAL_IMAGES_MAP[imageKey]
  }
  // 2. URL completa externa ou local
  if (
    imageKey.startsWith('http://') ||
    imageKey.startsWith('https://') ||
    imageKey.startsWith('/')
  ) {
    return imageKey
  }
  // 3. Arquivo persistido no PocketBase storage
  return pb.files.getURL(property, imageKey)
}

export const propertyService = {
  /**
   * Helper to resolve PocketBase image URL or fallback to curated curling image
   */
  getImageUrl(property: Property, index = 0): string {
    if (property.images && property.images.length > index && property.images[index]) {
      const resolved = resolveImageItem(property, property.images[index])
      if (resolved) return resolved
    }
    // Placeholder específico para chaves reservadas ou por tipo de imóvel
    const reservedKeyQueries: Record<string, string> = {
      'japim-fachada': 'brazilian-house-facade',
      'japim-entrada': 'glass-door-entrance',
      'japim-sala': 'hallway-interior-house',
      'japim-bancada': 'marble-countertop-kitchen',
      'japim-quarto': 'bedroom-interior-house',
      'japim-quarto-2': 'empty-bedroom-house',
      'japim-quarto-extra': 'empty-bedroom-house',
      'japim-servico': 'laundry-room-sink',
      'japim-integrado': 'open-living-room',
      'japim-area-externa': 'patio-terrace-house',
      'novo-estrela-fachada': 'brazilian-house-facade',
      'novo-estrela-interior': 'marble-floor-living-room',
      'novo-estrela-varanda': 'covered-porch-garage',
      'novo-estrela-cozinha': 'modern-kitchen-counter',
      'novo-estrela-varanda-2': 'porch-patio-house',
      'novo-estrela-tanque': 'laundry-area-sink',
      'monte-carlo-capa': 'luxury-resort-swimming-pool',
      'monte-carlo-portaria': 'gated-community-entrance-resort',
      'monte-carlo-ficha': 'modern-luxury-triplex-house',
      'monte-carlo-carwash': 'car-wash-garage-modern',
      'monte-carlo-barmolhado': 'pool-wet-bar-resort',
      'monte-carlo-aquaplay': 'kids-aqua-park-playground',
      'monte-carlo-piscina': 'luxury-resort-swimming-pool-deck',
      'monte-carlo-piscina-casas': 'triplex-houses-poolside-resort',
    }
    const key = property.images?.[index]
    if (key && reservedKeyQueries[key]) {
      return `https://img.usecurling.com/p/800/600?q=${reservedKeyQueries[key]}&color=orange`
    }

    // Fallback curated Skip CDN placeholder by type
    const queryMap: Record<string, string> = {
      casa: 'modern-house',
      apartamento: 'modern-apartment',
      cobertura: 'penthouse-view',
      terreno: 'land-property',
      comercial: 'modern-office',
      chacara: 'country-house',
    }
    const q = queryMap[property.type] || 'real-estate'
    return `https://img.usecurling.com/p/800/600?q=${q}&color=blue`
  },

  getAllImageUrls(property: Property): string[] {
    const reservedKeyQueries: Record<string, string> = {
      'japim-fachada': 'brazilian-house-facade',
      'japim-entrada': 'glass-door-entrance',
      'japim-sala': 'hallway-interior-house',
      'japim-bancada': 'marble-countertop-kitchen',
      'japim-quarto': 'bedroom-interior-house',
      'japim-quarto-2': 'empty-bedroom-house',
      'japim-quarto-extra': 'empty-bedroom-house',
      'japim-servico': 'laundry-room-sink',
      'japim-integrado': 'open-living-room',
      'japim-area-externa': 'patio-terrace-house',
      'novo-estrela-fachada': 'brazilian-house-facade',
      'novo-estrela-interior': 'marble-floor-living-room',
      'novo-estrela-varanda': 'covered-porch-garage',
      'novo-estrela-cozinha': 'modern-kitchen-counter',
      'novo-estrela-varanda-2': 'porch-patio-house',
      'novo-estrela-tanque': 'laundry-area-sink',
      'monte-carlo-capa': 'luxury-resort-swimming-pool',
      'monte-carlo-portaria': 'gated-community-entrance-resort',
      'monte-carlo-ficha': 'modern-luxury-triplex-house',
      'monte-carlo-carwash': 'car-wash-garage-modern',
      'monte-carlo-barmolhado': 'pool-wet-bar-resort',
      'monte-carlo-aquaplay': 'kids-aqua-park-playground',
      'monte-carlo-piscina': 'luxury-resort-swimming-pool-deck',
      'monte-carlo-piscina-casas': 'triplex-houses-poolside-resort',
    }

    if (property.images && property.images.length > 0) {
      return property.images
        .map((img) => {
          const resolved = resolveImageItem(property, img)
          if (resolved) return resolved
          if (reservedKeyQueries[img]) {
            return `https://img.usecurling.com/p/800/600?q=${reservedKeyQueries[img]}&color=orange`
          }
          return `https://img.usecurling.com/p/800/600?q=modern-house&color=orange`
        })
        .filter(Boolean)
    }
    const queryMap: Record<string, string[]> = {
      casa: ['modern-house', 'house-interior', 'luxury-pool'],
      apartamento: ['modern-apartment', 'apartment-living', 'modern-kitchen'],
      cobertura: ['penthouse-view', 'luxury-terrace', 'penthouse-interior'],
      terreno: ['land-property', 'land-aerial'],
      comercial: ['modern-office', 'meeting-room'],
      chacara: ['country-house', 'farm-garden'],
    }
    const queries = queryMap[property.type] || ['real-estate', 'interior-design']
    return queries.map((q) => `https://img.usecurling.com/p/800/600?q=${q}&color=blue`)
  },

  /**
   * List properties with optional filters
   */
  async list(filters?: PropertyFilterOptions): Promise<Property[]> {
    const filterClauses: string[] = []

    if (filters?.type && filters.type !== 'todos') {
      filterClauses.push(`type = "${filters.type}"`)
    }

    if (filters?.status && filters.status !== 'todos') {
      filterClauses.push(`status = "${filters.status}"`)
    }

    // Imóveis marcados como ocultos (sem foto real ou informação incompleta)
    // não aparecem na listagem pública.
    filterClauses.push('(oculto != true)')

    if (filters?.city && filters.city.trim() !== '') {
      filterClauses.push(`city ~ "${filters.city.trim()}"`)
    }

    if (filters?.state && filters.state.trim() !== '') {
      filterClauses.push(`state = "${filters.state.trim()}"`)
    }

    if (filters?.minPrice !== undefined && filters.minPrice > 0) {
      filterClauses.push(`price >= ${filters.minPrice}`)
    }

    if (filters?.maxPrice !== undefined && filters.maxPrice > 0) {
      filterClauses.push(`price <= ${filters.maxPrice}`)
    }

    if (filters?.minBedrooms !== undefined && filters.minBedrooms > 0) {
      filterClauses.push(`bedrooms >= ${filters.minBedrooms}`)
    }

    if (filters?.search && filters.search.trim() !== '') {
      const s = filters.search.trim()
      filterClauses.push(
        `(title ~ "${s}" || description ~ "${s}" || city ~ "${s}" || neighborhood ~ "${s}")`,
      )
    }

    const filterString = filterClauses.length > 0 ? filterClauses.join(' && ') : ''

    const records = await pb.collection('properties').getFullList<Property>({
      filter: filterString,
      sort: '-destaque,-created',
      expand: 'seller',
    })

    return records
  },

  /**
   * Get single property by ID
   */
  async getById(id: string): Promise<Property> {
    return await pb.collection('properties').getOne<Property>(id, {
      expand: 'seller',
    })
  },

  /**
   * Get properties created by a specific seller
   */
  async listBySeller(sellerId: string): Promise<Property[]> {
    return await pb.collection('properties').getFullList<Property>({
      filter: `seller = "${sellerId}"`,
      sort: '-created',
      expand: 'seller',
    })
  },

  /**
   * Create new property advertisement (supports FormData for image uploads)
   */
  async create(data: FormData | Partial<Property>): Promise<Property> {
    return await pb.collection('properties').create<Property>(data)
  },

  /**
   * Update existing property
   */
  async update(id: string, data: FormData | Partial<Property>): Promise<Property> {
    return await pb.collection('properties').update<Property>(id, data)
  },

  /**
   * Delete property
   */
  async delete(id: string): Promise<boolean> {
    return await pb.collection('properties').delete(id)
  },
}
