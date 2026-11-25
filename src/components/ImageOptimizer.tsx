import { useState, useRef, useEffect } from 'react'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { buildCdnSrcSet, resizeCdnUrl } from '@/lib/imageSizes'

interface ImageOptimizerProps {
  src: string
  alt: string
  className?: string
  /** Tailwind object-position class (ex.: object-top) */
  position?: string
  style?: CSSProperties
  loading?: 'lazy' | 'eager'
  /** Larguras (px) para o srcset. Ativo apenas para URLs do CDN de placeholders. */
  widths?: number[]
  /** Largura renderizada estimada, para o atributo sizes do srcset. */
  sizes?: string
  /**
   * Quando true, a imagem carrega com prioridade (fetchPriority="high", loading="eager").
   * Use apenas na imagem principal acima da dobra (LCP).
   */
  priority?: boolean
}

/**
 * <img> com skeleton enquanto carrega e fallback neutro em caso de erro.
 * Mantém lazy loading + decoding async por padrão, com srcset/sizes
 * responsivos quando a URL aponta para o CDN de placeholders.
 */
export const ImageOptimizer = ({
  src,
  alt,
  className,
  position,
  style,
  loading = 'lazy',
  widths = [400, 640, 800, 1200],
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  priority = false,
}: ImageOptimizerProps) => {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  // Imagem já em cache: o onLoad pode não disparar após o mount.
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true)
  }, [])

  useEffect(() => {
    setLoaded(false)
    setFailed(false)
  }, [src])

  const srcSet = buildCdnSrcSet(src, widths) || undefined
  const effectiveLoading = priority ? 'eager' : loading

  return (
    <div className={cn('relative overflow-hidden', className)} style={style}>
      {!loaded && !failed && (
        <div className="absolute inset-0 animate-pulse bg-muted" aria-hidden="true" />
      )}
      {failed ? (
        <div
          className="flex h-full w-full min-h-24 items-center justify-center bg-muted text-muted-foreground text-xs"
          role="img"
          aria-label={alt}
        >
          Imagem indisponível
        </div>
      ) : (
        <img
          ref={imgRef}
          src={resizeCdnUrl(src, 800)}
          alt={alt}
          className={cn('h-full w-full', position)}
          loading={effectiveLoading}
          decoding="async"
          {...(srcSet ? { srcSet, sizes } : {})}
          {...(priority ? { fetchPriority: 'high' as const } : {})}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
