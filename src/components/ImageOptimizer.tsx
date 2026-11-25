import { useState, useRef, useEffect } from 'react'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

interface ImageOptimizerProps {
  src: string
  alt: string
  className?: string
  /** Tailwind object-position class (ex.: object-top) */
  position?: string
  style?: CSSProperties
  loading?: 'lazy' | 'eager'
}

/**
 * <img> com skeleton enquanto carrega e fallback neutro em caso de erro.
 * O arquivo servido é sempre o asset otimizado (WebP) do bundle.
 */
export const ImageOptimizer = ({
  src,
  alt,
  className,
  position,
  style,
  loading = 'lazy',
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
          src={src}
          alt={alt}
          className={cn('h-full w-full', position)}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
