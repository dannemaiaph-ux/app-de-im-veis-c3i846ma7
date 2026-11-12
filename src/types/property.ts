export type PropertyType =
  | 'casa'
  | 'apartamento'
  | 'terreno'
  | 'comercial'
  | 'cobertura'
  | 'chacara'
export type PropertyStatus = 'disponivel' | 'negociando' | 'vendido'

export interface User {
  id: string
  email: string
  name?: string
  avatar?: string
  created?: string
  updated?: string
}

export type PropertyPurpose = 'venda' | 'aluguel'

export interface Property {
  id: string
  title: string
  description: string
  type: PropertyType
  purpose?: PropertyPurpose
  is_caixa_partner?: boolean
  destaque?: boolean
  oculto?: boolean
  price: number
  city: string
  state: string
  neighborhood?: string
  address?: string
  bedrooms?: number
  bathrooms?: number
  area?: number
  parking_spots?: number
  images: string[]
  seller: string
  expand?: {
    seller?: User
  }
  status: PropertyStatus
  created: string
  updated: string
}

export interface Message {
  id: string
  property: string
  sender: string
  seller: string
  content: string
  buyer_phone?: string
  buyer_name?: string
  is_read?: boolean
  created: string
  updated: string
  expand?: {
    property?: Property
    sender?: User
    seller?: User
  }
}

export interface PropertyFilterOptions {
  search?: string
  type?: PropertyType | 'todos'
  minPrice?: number
  maxPrice?: number
  city?: string
  state?: string
  minBedrooms?: number
  status?: PropertyStatus | 'todos'
}
