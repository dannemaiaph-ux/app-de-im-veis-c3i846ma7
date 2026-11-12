/* Medição e rastreamento — Google Analytics 4 + Meta Pixel
 * IDs centralizados aqui. Para trocar, altere apenas as constantes abaixo.
 */

export const GA4_ID = 'G-DNEPC1VQF1'
export const META_PIXEL_ID = '2008107766615131'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string }
    _fbq?: unknown
  }
}

let started = false
let lastPath: string | null = null

function ensureGtag() {
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA4_ID, { send_page_view: false })

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`
    document.head.appendChild(script)
  }
}

function ensurePixel() {
  if (!window.fbq) {
    const fbq: Window['fbq'] = function () {
      // eslint-disable-next-line prefer-rest-params
      fbq!.queue!.push(arguments)
    } as Window['fbq']
    fbq!.queue = []
    fbq!.loaded = true
    fbq!.version = '2.0'
    window.fbq = fbq
    window._fbq = fbq

    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)

    window.fbq!('init', META_PIXEL_ID)
    window.fbq!('set', 'autoConfig', false, META_PIXEL_ID)
  }
}

/** Carrega as bibliotecas de medição uma única vez. */
export function initTracking() {
  if (started || typeof window === 'undefined') return
  started = true
  ensureGtag()
  ensurePixel()
}

/** Dispara visualização de página — chamado a cada troca de rota. */
export function trackPageView(path: string, title?: string) {
  if (typeof window === 'undefined') return
  if (lastPath === path) return
  lastPath = path

  if (window.gtag) {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_location: window.location.href,
      page_title: title || document.title,
    })
  }
  if (window.fbq) {
    window.fbq('track', 'PageView')
  }
}

/** Eventos personalizados usados nos pontos de conversão do site. */
export function trackEvent(
  name: 'Lead' | 'Contact' | 'ViewContent' | 'Search' | 'CompleteRegistration',
  params: Record<string, unknown> = {},
) {
  if (typeof window === 'undefined') return

  if (window.fbq) {
    const pixelMap: Record<string, string> = {
      Lead: 'Lead',
      Contact: 'Contact',
      ViewContent: 'ViewContent',
      Search: 'Search',
      CompleteRegistration: 'CompleteRegistration',
    }
    window.fbq('track', pixelMap[name], params)
  }
  if (window.gtag) {
    window.gtag('event', name.toLowerCase(), params)
  }
}
