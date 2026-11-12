import React, { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { trackEvent } from '@/lib/tracking'

interface FloatingWhatsAppProps {
  phoneNumber?: string
  defaultMessage?: string
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  phoneNumber = '5591988068000',
  defaultMessage = 'Olá! Vim pelo site da Corretora MODELO e gostaria de falar com um consultor.',
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const encodedMessage = encodeURIComponent(defaultMessage)
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

  return (
    <aside
      aria-label="Atendimento via WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
    >
      {/* Tooltip / Mini card interativo */}
      {isOpen && (
        <div className="w-72 sm:w-80 rounded-2xl border border-border bg-card p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-200 text-card-foreground">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-border/60">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs">
                <MessageCircle className="h-5 w-5" />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-card" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">Corretora MODELO</p>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  Online agora • Resposta rápida
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground rounded-full p-1 transition-colors"
              aria-label="Fechar pop-up"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="py-3 text-xs text-muted-foreground leading-relaxed space-y-2">
            <p className="bg-muted/60 p-2.5 rounded-xl rounded-tl-xs text-foreground">
              👋 Olá! Como podemos ajudar você hoje? Fale com nossa equipe sobre compra, venda ou
              financiamento Caixa.
            </p>
            <p className="text-[11px] text-muted-foreground leading-tight">
              Correspondente Caixa Econômica Federal • CRECI PJ J1315 / CRECI 3167
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('Contact', { method: 'whatsapp', source: 'botao_flutuante' })}
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs shadow-md transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Iniciar conversa no WhatsApp
          </a>
        </div>
      )}

      {/* Floating Button */}
      <div className="flex items-center gap-2">
        {!isOpen && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/95 border border-border shadow-md text-xs font-semibold text-foreground backdrop-blur animate-in fade-in">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Fale conosco no WhatsApp
          </span>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 group"
          aria-label="Abrir atendimento pelo WhatsApp"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping opacity-75" />
          <MessageCircle className="h-7 w-7 relative transition-transform group-hover:scale-110" />
        </button>
      </div>
    </aside>
  )
}

export default FloatingWhatsApp
