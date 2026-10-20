import pb from '@/lib/pocketbase/client'
import { Property, PropertyFilterOptions } from '@/types/property'

export const propertyService = {
  /**
   * Helper to resolve PocketBase image URL or fallback to curated curling image
   */
  getImageUrl(property: Property, index = 0): string {
    if (property.images && property.images.length > index && property.images[index]) {
      return pb.files.getURL(property, property.images[index])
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
    if (property.images && property.images.length > 0) {
      return property.images.map((img) => pb.files.getURL(property, img))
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
      sort: '-created',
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
