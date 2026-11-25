/**
 * Helper de compressão de imagens via CDN (img.usecurling.com) para URLs externas.
 * Não converte nem renomeia nenhum asset local — apenas URLs externas (placeholder
 * CDN usados como fallback) ganham parâmetros de redimensionamento/compressão.
 */

const CDN_HOST = 'img.usecurling.com'

/**
 * Reescreve uma URL externa do CDN de placeholders para larguras menores.
 * URLs locais (assets do bundle) e de outros hosts são devolvidas como estão.
 */
export function resizeCdnUrl(url: string, width: number): string {
  try {
    const parsed = new URL(url, window.location.origin)
    if (parsed.host !== CDN_HOST) return url
    const path = parsed.pathname // /p/800/600 ou /ppl/large
    const m = path.match(/^\/(p|ppl)\/(\d+)(\/(\d+))?$/)
    if (!m) return url
    if (m[1] === 'ppl') {
      parsed.pathname = `/ppl/${width >= 256 ? 'large' : 'thumbnail'}`
    } else {
      const ratio = m[4] ? Number(m[4]) / Number(m[2]) : 3 / 4
      const newWidth = Math.min(width, Number(m[2]))
      parsed.pathname = `/p/${newWidth}/${Math.round(newWidth * ratio)}`
    }
    return parsed.toString()
  } catch {
    return url
  }
}

/**
 * Constrói srcset de URLs do CDN para as larguras pedidas (apenas hosts conhecidos).
 */
export function buildCdnSrcSet(url: string, widths: number[]): string {
  const entries = widths
    .map((w) => {
      const resized = resizeCdnUrl(url, w)
      return resized === url ? null : `${resized} ${w}w`
    })
    .filter(Boolean)
  return entries.join(', ')
}
