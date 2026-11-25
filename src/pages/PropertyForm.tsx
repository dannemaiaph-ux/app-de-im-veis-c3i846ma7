import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { propertyService } from '@/services/propertyService'
import { Seo } from '@/components/Seo'
import { trackEvent } from '@/lib/tracking'
import { PropertyType, PropertyStatus, Property } from '@/types/property'
import { PROPERTY_TYPES, PROPERTY_STATUS } from '@/lib/formatters'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Building2,
  Upload,
  X,
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react'

export default function PropertyForm() {
  const { id } = useParams<{ id: string }>()
  const isEditing = !!id
  const navigate = useNavigate()
  const { user, isAuthenticated, isLoading: authLoading } = useAuth()

  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(isEditing)
  const [error, setError] = useState<string | null>(null)

  // Form states
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<PropertyType>('apartamento')
  const [purpose, setPurpose] = useState<'venda' | 'aluguel'>('venda')
  const [isCaixaPartner, setIsCaixaPartner] = useState(false)
  const [destaque, setDestaque] = useState(false)
  const [price, setPrice] = useState<string>('')
  const [city, setCity] = useState('Castanhal')
  const [state, setState] = useState('PA')
  const [neighborhood, setNeighborhood] = useState('')
  const [address, setAddress] = useState('')
  const [bedrooms, setBedrooms] = useState<string>('')
  const [bathrooms, setBathrooms] = useState<string>('')
  const [area, setArea] = useState<string>('')
  const [parkingSpots, setParkingSpots] = useState<string>('')
  const [status, setStatus] = useState<PropertyStatus>('disponivel')

  // Existing images & New files
  const [existingImages, setExistingImages] = useState<string[]>([])
  const [newFiles, setNewFiles] = useState<File[]>([])
  const [newFilePreviews, setNewFilePreviews] = useState<string[]>([])

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login?redirect=' + encodeURIComponent(window.location.pathname))
    }
  }, [authLoading, isAuthenticated, navigate])

  // Load existing property when editing
  useEffect(() => {
    async function loadProperty() {
      if (!id) return
      try {
        setInitialLoading(true)
        const prop = await propertyService.getById(id)

        if (user && prop.seller !== user.id) {
          setError('Você não tem permissão para editar este anúncio.')
          return
        }

        setTitle(prop.title)
        setDescription(prop.description)
        setType(prop.type)
        setPurpose(prop.purpose || 'venda')
        setIsCaixaPartner(Boolean(prop.is_caixa_partner))
        setDestaque(Boolean(prop.destaque))
        setPrice(String(prop.price))
        setCity(prop.city)
        setState(prop.state)
        setNeighborhood(prop.neighborhood || '')
        setAddress(prop.address || '')
        setBedrooms(prop.bedrooms !== undefined ? String(prop.bedrooms) : '')
        setBathrooms(prop.bathrooms !== undefined ? String(prop.bathrooms) : '')
        setArea(prop.area !== undefined ? String(prop.area) : '')
        setParkingSpots(prop.parking_spots !== undefined ? String(prop.parking_spots) : '')
        setStatus(prop.status || 'disponivel')
        setExistingImages(prop.images || [])
      } catch (err: any) {
        console.error('Error loading property for edit:', err)
        setError('Não foi possível carregar os dados do imóvel.')
      } finally {
        setInitialLoading(false)
      }
    }

    if (isEditing && user) {
      loadProperty()
    }
  }, [id, isEditing, user])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return
    const filesArray = Array.from(e.target.files)
    const validFiles = filesArray.filter((file) => file.type.startsWith('image/'))

    setNewFiles((prev) => [...prev, ...validFiles])

    // Create object URLs for previews
    const previews = validFiles.map((file) => URL.createObjectURL(file))
    setNewFilePreviews((prev) => [...prev, ...previews])
  }

  const handleRemoveNewFile = (index: number) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index))
    setNewFilePreviews((prev) => {
      URL.revokeObjectURL(prev[index])
      return prev.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      setError('Sessão expirada. Faça login novamente.')
      return
    }

    if (!title.trim() || !description.trim() || !price || !city.trim() || !state.trim()) {
      setError('Por favor, preencha todos os campos obrigatórios (*).')
      return
    }

    try {
      setLoading(true)
      setError(null)

      const formData = new FormData()
      formData.append('title', title.trim())
      formData.append('description', description.trim())
      formData.append('type', type)
      formData.append('purpose', purpose)
      formData.append('is_caixa_partner', String(isCaixaPartner))
      formData.append('destaque', String(destaque))
      formData.append('price', String(Number(price)))
      formData.append('city', city.trim())
      formData.append('state', state.trim().toUpperCase())
      formData.append('neighborhood', neighborhood.trim())
      formData.append('address', address.trim())
      // Moderação: anúncio de terceiros entra como "em_analise" e só aparece
      // no site depois que a corretora aprovar. A conta da corretora publica direto.
      const CORRETORA_ACCOUNT_ID = 'cxaeubjpfkf7zsr'
      const publishedStatus = !isEditing && user.id !== CORRETORA_ACCOUNT_ID ? 'em_analise' : status
      formData.append('status', publishedStatus)

      if (bedrooms) formData.append('bedrooms', String(Number(bedrooms)))
      if (bathrooms) formData.append('bathrooms', String(Number(bathrooms)))
      if (area) formData.append('area', String(Number(area)))
      if (parkingSpots) formData.append('parking_spots', String(Number(parkingSpots)))

      if (!isEditing) {
        formData.append('seller', user.id)
      }

      // Append new images
      for (const file of newFiles) {
        formData.append('images', file)
      }

      trackEvent('Lead', {
        content_name: isEditing ? 'Edição de anúncio' : 'Novo anúncio publicado',
        content_type: 'property',
      })

      let resultProperty: Property
      if (isEditing && id) {
        resultProperty = await propertyService.update(id, formData)
      } else {
        resultProperty = await propertyService.create(formData)
      }

      navigate(`/imovel/${resultProperty.id}`)
    } catch (err: any) {
      console.error('Error saving property:', err)
      setError(
        err?.message ||
          'Ocorreu um erro ao salvar o anúncio. Verifique os campos e tente novamente.',
      )
    } finally {
      setLoading(false)
    }
  }

  if (initialLoading) {
    return (
      <div className="container max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground">Carregando dados do anúncio...</p>
      </div>
    )
  }

  return (
    <div className="container max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Seo
        title={
          isEditing ? 'Editar anúncio | Corretora MODELO' : 'Anunciar imóvel | Corretora MODELO'
        }
        description={
          isEditing
            ? 'Edite as informações e fotos do seu anúncio na plataforma da Corretora MODELO.'
            : 'Publique seu imóvel gratuitamente na plataforma da Corretora MODELO e receba contatos de compradores em Castanhal, Belém e região.'
        }
        path={isEditing ? `/imovel/${id}/editar` : '/anunciar'}
      />
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate(-1)}
        className="gap-2 text-muted-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </Button>

      <Card className="border shadow-sm">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Building2 className="h-6 w-6 text-primary" />
            {isEditing ? 'Editar Anúncio do Imóvel' : 'Publicar Novo Anúncio'}
          </CardTitle>
          <CardDescription>
            Preencha as informações do imóvel para que compradores encontrem e contatem você
            diretamente.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-destructive/10 text-destructive border border-destructive/20 flex items-center gap-3 text-sm">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informações Básicas */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider text-muted-foreground">
                1. Informações Principais
              </h3>

              <div className="space-y-1.5">
                <Label htmlFor="title">Título do Anúncio *</Label>
                <Input
                  id="title"
                  required
                  placeholder="Ex: Apartamento 3 quartos nos Jardins com varanda gourmet"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="type">Tipo de Imóvel *</Label>
                  <Select value={type} onValueChange={(val) => setType(val as PropertyType)}>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROPERTY_TYPES.filter((t) => t.value !== 'todos').map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="purpose">Finalidade</Label>
                  <Select
                    value={purpose}
                    onValueChange={(val) => setPurpose(val as 'venda' | 'aluguel')}
                  >
                    <SelectTrigger id="purpose">
                      <SelectValue placeholder="Finalidade" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="venda">Venda</SelectItem>
                      <SelectItem value="aluguel">Aluguel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="price">Valor (R$) *</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    step="1000"
                    required
                    placeholder="Ex: 450000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="status">Status do Anúncio</Label>
                  <Select value={status} onValueChange={(val) => setStatus(val as PropertyStatus)}>
                    <SelectTrigger id="status">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROPERTY_STATUS.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Opções e Destaque */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-3 rounded-lg border bg-amber-500/5 border-amber-500/20">
                  <input
                    type="checkbox"
                    id="isCaixaPartner"
                    checked={isCaixaPartner}
                    onChange={(e) => setIsCaixaPartner(e.target.checked)}
                    className="h-4 w-4 rounded border-amber-400 text-primary focus:ring-primary cursor-pointer"
                  />
                  <label
                    htmlFor="isCaixaPartner"
                    className="text-xs sm:text-sm font-medium cursor-pointer text-foreground"
                  >
                    Financiamento Caixa (Correspondente Caixa Aqui)
                  </label>
                </div>

                <div className="flex items-center gap-2 p-3 rounded-lg border bg-primary/5 border-primary/20">
                  <input
                    type="checkbox"
                    id="destaque"
                    checked={destaque}
                    onChange={(e) => setDestaque(e.target.checked)}
                    className="h-4 w-4 rounded border-primary/40 text-primary focus:ring-primary cursor-pointer"
                  />
                  <label
                    htmlFor="destaque"
                    className="text-xs sm:text-sm font-medium cursor-pointer text-foreground flex items-center gap-1.5"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    Anúncio em destaque (aparece primeiro na página inicial)
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Descrição Completa *</Label>
                <Textarea
                  id="description"
                  required
                  rows={5}
                  placeholder="Descreva detalhes como acabamento, mobília, condomínio, diferenciais, luminosidade e proximidades..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="resize-none"
                />
              </div>
            </div>

            {/* Localização */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                2. Localização do Imóvel
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="sm:col-span-3 space-y-1.5">
                  <Label htmlFor="city">Cidade *</Label>
                  <Input
                    id="city"
                    required
                    placeholder="Ex: São Paulo"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="state">Estado (UF) *</Label>
                  <Input
                    id="state"
                    required
                    maxLength={2}
                    placeholder="SP"
                    value={state}
                    onChange={(e) => setState(e.target.value.toUpperCase())}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="neighborhood">Bairro</Label>
                  <Input
                    id="neighborhood"
                    placeholder="Ex: Jardins"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="address">Endereço / Referência (opcional)</Label>
                  <Input
                    id="address"
                    placeholder="Ex: Rua Oscar Freire, 1200"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Características */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                3. Características do Imóvel
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="bedrooms">Quartos</Label>
                  <Input
                    id="bedrooms"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="bathrooms">Banheiros</Label>
                  <Input
                    id="bathrooms"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={bathrooms}
                    onChange={(e) => setBathrooms(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="parkingSpots">Vagas</Label>
                  <Input
                    id="parkingSpots"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={parkingSpots}
                    onChange={(e) => setParkingSpots(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="area">Área Útil (m²)</Label>
                  <Input
                    id="area"
                    type="number"
                    min="0"
                    placeholder="Ex: 85"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Fotos */}
            <div className="space-y-4 pt-4 border-t">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                4. Fotos do Imóvel
              </h3>

              <div className="border-2 border-dashed rounded-xl p-6 text-center hover:border-primary/50 transition-colors bg-muted/20">
                <input
                  type="file"
                  id="imageUpload"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <label htmlFor="imageUpload" className="cursor-pointer block space-y-2">
                  <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                    <Upload className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-semibold text-primary hover:underline">
                      Clique para adicionar fotos
                    </span>
                    <span className="text-muted-foreground text-xs block mt-1">
                      PNG, JPG ou WebP até 10MB por foto (máx. 8 imagens)
                    </span>
                  </div>
                </label>
              </div>

              {/* Previews */}
              {newFilePreviews.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-muted-foreground block">
                    Novas fotos selecionadas ({newFilePreviews.length}):
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {newFilePreviews.map((url, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-video rounded-lg overflow-hidden border group bg-muted"
                      >
                        <img
                          src={url}
                          alt={`Upload preview ${idx}`}
                          width={120}
                          height={68}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveNewFile(idx)}
                          className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
                          title="Remover foto"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-6 border-t flex items-center justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={loading} className="gap-2 font-semibold">
                {loading ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Publicar Anúncio'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
