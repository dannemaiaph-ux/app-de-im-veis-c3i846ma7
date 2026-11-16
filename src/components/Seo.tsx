import { useEffect } from 'react'

const SITE_URL = 'https://www.corretoramodelo.com'
// Arte de compartilhamento hospedada no próprio app (foto real de imóvel).
const OG_IMAGE = 'https://www.corretoramodelo.com/og-image.jpeg'

interface SeoProps {
  title: string
  description: string
  path?: string
  image?: string
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Atualiza title, description, canonical e tags de compartilhamento (Open Graph)
 * a cada página. Essencial para que cada anúncio e cada link de campanha
 * apareçam corretamente quando compartilhados no WhatsApp ou no Instagram.
 */
export function Seo({ title, description, path = '/', image }: SeoProps) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`
    const img = image
      ? image.startsWith('http')
        ? image
        : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`
      : OG_IMAGE

    document.title = title
    setMeta('name', 'description', description)
    setLink('canonical', url)

    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', img)
    setMeta('property', 'og:type', path === '/' ? 'website' : 'article')
    setMeta('property', 'og:site_name', 'Corretora MODELO — Imóveis e Investimentos')
    setMeta('property', 'og:locale', 'pt_BR')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', img)
  }, [title, description, path, image])

  return null
}
