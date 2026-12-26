import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { trackWhatsAppClick } from './utils/analytics'

const page = window.location.pathname.replace(/\/$/, '')
const pricingPage = ['/cuanto-cuesta-una-pagina-web-en-colombia', '/precios', '/precios-paginas-web-colombia'].includes(page)
if (pricingPage || ['', '/v2', '/diseno-web-cali'].includes(page)) {
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return
    const link = event.target.closest('a[href^="https://wa.me/"]')
    if (!link) return

    const section = link.closest('section, header, footer')
    const location = section?.matches('header') ? 'header'
      : section?.matches('footer') ? 'footer'
      : section?.id === 'faq' ? 'faq'
      : pricingPage ? 'pricing'
      : section?.id === 'hero' ? 'hero' : 'seo_cali'
    trackWhatsAppClick({ location, label: section?.id || location, clickOnly: true })
  }, { capture: true })
}

(window as any).__BUILD_ID__ = '2026-09-29T17:28:00';

const rootElement = document.getElementById('root')!;

// Si existe contenido estático pre-renderizado, hidratar para preservar nodos del DOM y fijar LCP < 2.5s
if (rootElement.hasChildNodes() && !rootElement.querySelector('svg[aria-label="Cargando JP Studios"]')) {
  hydrateRoot(
    rootElement,
    <StrictMode>
      <App />
    </StrictMode>,
  );
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
