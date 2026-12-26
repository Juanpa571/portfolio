import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const indexHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html does not exist.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

// Pages to generate as physical static folders for Cloudflare Pages & instant 200 OK
const pages = [
  {
    route: 'diseno-web-cali',
    title: 'Diseño de Páginas Web en Cali | Páginas Web para Vender — JP Studios',
    description: 'Diseño de páginas web en Cali y desarrollo a medida en React 19. Sitios web ultrarrápidos concebidos para vender, convertir visitas y posicionar en buscadores.',
    canonical: 'https://jpchacon.com/diseno-web-cali',
    breadcrumbName: 'Diseño Web Cali',
    faqItems: [
      {
        question: '¿Por qué React 19 supera a WordPress en conversión?',
        answer: 'Los sitios en React no cargan bases de datos pesadas ni decenas de plugins lentos en cada visita. Entregan HTML puro pre-renderizado con transiciones instantáneas, reduciendo la fricción a cero y aumentando drásticamente la retención móvil.'
      },
      {
        question: '¿Cuánto tiempo toma desarrollar una página web completa?',
        answer: 'Los proyectos estándar se entregan habitualmente en un plazo de 14 días calendario, incluyendo arquitectura, diseño de interfaces, optimización SEO y pruebas de rendimiento en producción.'
      }
    ],
    h1: 'Diseño de Páginas Web en Cali y Desarrollo a Medida en React 19',
    mainHtml: `
      <article class="max-w-4xl mx-auto px-6 py-16 sm:py-24 text-left font-sans">
        <header class="mb-12 border-b border-black/10 pb-8">
          <a href="/" class="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-black/60 hover:text-black mb-6">
            ← Volver al inicio
          </a>
          <h1 class="text-3xl sm:text-5xl font-normal tracking-tight text-black leading-tight mb-6">
            Diseño de Páginas Web en Cali y Desarrollo a Medida en React 19
          </h1>
          <p class="text-lg text-black/80 leading-relaxed font-sans max-w-3xl">
            En JP Studios diseño sitios web corporativos y páginas de aterrizaje orientadas a la conversión comercial. Elimino los constructores visuales pesados como WordPress o Divi para construir en código limpio con React 19, TypeScript y Tailwind CSS, garantizando velocidad de carga de nivel mundial y propiedad total de tu activo digital.
          </p>
        </header>

        <section class="space-y-10 mb-16">
          <div class="p-6 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
            <h2 class="text-xl font-medium text-black mb-3">Arquitectura a medida sin mensualidades ocultas</h2>
            <p class="text-sm text-black/75 leading-relaxed">
              Tu proyecto se entrega con código fuente completo, dominio a tu nombre y hospedaje en infraestructura global de Cloudflare. No cobro mensualidades forzosas ni te ato a licencias de plugins vulnerables: el sitio web es 100% de tu empresa desde el primer día.
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
            <h2 class="text-xl font-medium text-black mb-3">Velocidad móvil certificada: 94/100 en PageSpeed</h2>
            <p class="text-sm text-black/75 leading-relaxed">
              Aplico compresión moderna WebP, división de código por rutas y cero bloqueo de CPU (0 ms TBT). Esto asegura una experiencia fluida e instantánea en cualquier teléfono inteligente, mejorando directamente la tasa de conversión de cada visitante en cliente potencial.
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
            <h2 class="text-xl font-medium text-black mb-3">Ruta de conversión directa a WhatsApp</h2>
            <p class="text-sm text-black/75 leading-relaxed">
              En el mercado hispanohablante, la decisión de compra se concreta en canales directos. Integro botones estratégicos de mensajería instantánea con mensajes preconfigurados según el servicio de interés, eliminando formularios complejos y acelerando el cierre de contratos comerciales.
            </p>
          </div>

          <div class="p-6 rounded-2xl bg-black/[0.02] border border-black/[0.06]">
            <h2 class="text-xl font-medium text-black mb-3">Preparación para Inteligencia Artificial (AEO & GEO)</h2>
            <p class="text-sm text-black/75 leading-relaxed">
              Estructuro manifiestos de IA (llms.txt) y marcado semántico que permiten a ChatGPT, Gemini y Perplexity extraer información precisa sobre los servicios y ventajas de tu empresa para recomendarlos a potenciales compradores.
            </p>
          </div>
        </section>

        <section class="border-t border-black/10 pt-12">
          <h2 class="text-2xl font-normal tracking-tight text-black mb-6">Preguntas Frecuentes sobre Diseño Web</h2>
          <div class="space-y-6">
            <div class="border-b border-black/10 pb-4">
              <h3 class="text-base font-medium text-black mb-2">¿Por qué React 19 supera a WordPress en conversión?</h3>
              <p class="text-sm text-black/75 leading-relaxed">
                Los sitios en React no cargan bases de datos pesadas ni decenas de plugins lentos en cada visita. Entregan HTML puro pre-renderizado con transiciones instantáneas, reduciendo la fricción a cero y aumentando drásticamente la retención móvil.
              </p>
            </div>
            <div class="border-b border-black/10 pb-4">
              <h3 class="text-base font-medium text-black mb-2">¿Cuánto tiempo toma desarrollar una página web completa?</h3>
              <p class="text-sm text-black/75 leading-relaxed">
                Los proyectos estándar se entregan habitualmente en un plazo de 14 días calendario, incluyendo arquitectura, diseño de interfaces, optimización SEO y pruebas de rendimiento en producción.
              </p>
            </div>
          </div>
        </section>

        <footer class="mt-16 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="text-xs text-black/60">
            <span>JP Studios · Juan Pablo Chacón</span> · <span>Cali, Colombia</span>
          </div>
          <a href="https://wa.me/573177371301?text=Hola%20Juan%20Pablo%2C%20quiero%20cotizar%20un%20sitio%20web%20a%20medida." target="_blank" rel="noopener noreferrer" class="px-6 py-2.5 rounded-full bg-[#141517] hover:bg-black text-white text-xs font-medium inline-flex items-center gap-2">
            <span>Iniciar Proyecto por WhatsApp</span> ↗
          </a>
        </footer>
      </article>
    `,
  },
  {
    route: 'privacidad',
    title: 'Política de Privacidad | JP Studios — Juan Pablo Chacón',
    description: 'Política de privacidad y tratamiento de datos personales de JP Studios conforme a la Ley 1581 de 2012 de Colombia. Transparencia, seguridad y cero comercialización de datos.',
    canonical: 'https://jpchacon.com/privacidad',
    breadcrumbName: 'Políticas de Privacidad',
    faqItems: [],
    h1: 'Política de Privacidad y Tratamiento de Datos Personales',
    mainHtml: `
      <article class="max-w-4xl mx-auto px-6 py-16 sm:py-24 text-left font-sans">
        <header class="mb-12 border-b border-black/10 pb-8">
          <a href="/" class="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-black/60 hover:text-black mb-6">
            ← Volver al inicio
          </a>
          <h1 class="text-3xl sm:text-5xl font-normal tracking-tight text-black leading-tight mb-4">
            Política de Privacidad y Tratamiento de Información
          </h1>
          <p class="text-xs font-mono text-black/50">Última actualización: Septiembre de 2026 · Conforme a Ley 1581 de 2012 (Colombia)</p>
        </header>

        <section class="space-y-8 text-sm text-black/80 leading-relaxed">
          <div>
            <h2 class="text-lg font-medium text-black mb-2">1. Responsable del Tratamiento</h2>
            <p>
              El responsable del tratamiento de la información personal recopilada a través de este sitio web es Juan Pablo Chacón, actuando bajo el nombre comercial JP Studios, con domicilio en la ciudad de Santiago de Cali, Valle del Cauca. Correo electrónico de contacto: hola@jpchacon.com.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">2. Finalidad del Tratamiento</h2>
            <p>
              La información suministrada voluntariamente por los usuarios a través de canales de contacto directo (WhatsApp o correo electrónico) se utiliza exclusivamente para responder consultas comerciales, elaborar propuestas de diseño y desarrollo web, y gestionar la relación contractual y técnica durante el desarrollo de los proyectos solicitados.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">3. Compromiso de No Comercialización</h2>
            <p>
              El estudio no vende, cede, alquila ni comparte bajo ninguna circunstancia información personal o datos de contacto a terceras partes para fines publicitarios, de telemercadeo o listas masivas de correo.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">4. Derechos del Titular (Habeas Data)</h2>
            <p>
              De acuerdo con la legislación vigente en Colombia, el titular de los registros tiene derecho en todo momento a conocer, actualizar, rectificar y solicitar la supresión de sus datos de las bases de contacto enviando una solicitud formal a hola@jpchacon.com.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">5. Medidas de Seguridad y Cifrado</h2>
            <p>
              Se implementan protocolos modernos de protección técnica en tránsito mediante certificados SSL/TLS y cabeceras de seguridad estrictas en la infraestructura de Cloudflare, evitando accesos no autorizados o interceptaciones indebidas.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">6. Periodo de Conservación</h2>
            <p>
              Las comunicaciones comerciales se conservan únicamente durante el tiempo estrictamente necesario para cumplir las finalidades del servicio acordado o los requerimientos legales y contables aplicables.
            </p>
          </div>
        </section>

        <footer class="mt-16 pt-8 border-t border-black/10 text-xs text-black/60">
          <span>Juan Pablo Chacón · Santiago de Cali</span> · <span>hola@jpchacon.com</span>
        </footer>
      </article>
    `,
  },
  {
    route: 'terminos',
    title: 'Términos del Servicio | JP Studios — Juan Pablo Chacón',
    description: 'Términos y condiciones de contratación y uso de los servicios de diseño web, desarrollo en React 19 y posicionamiento SEO de JP Studios. Acuerdos claros sin letra pequeña.',
    canonical: 'https://jpchacon.com/terminos',
    breadcrumbName: 'Términos del Servicio',
    faqItems: [],
    h1: 'Términos y Condiciones del Servicio',
    mainHtml: `
      <article class="max-w-4xl mx-auto px-6 py-16 sm:py-24 text-left font-sans">
        <header class="mb-12 border-b border-black/10 pb-8">
          <a href="/" class="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-black/60 hover:text-black mb-6">
            ← Volver al inicio
          </a>
          <h1 class="text-3xl sm:text-5xl font-normal tracking-tight text-black leading-tight mb-4">
            Términos y Condiciones del Servicio
          </h1>
          <p class="text-xs font-mono text-black/50">Última actualización: Septiembre de 2026 · Acuerdos transparentes sin letra pequeña</p>
        </header>

        <section class="space-y-8 text-sm text-black/80 leading-relaxed">
          <div>
            <h2 class="text-lg font-medium text-black mb-2">1. Alcance de los Servicios</h2>
            <p>
              JP Studios ofrece servicios profesionales de diseño de interfaces web, desarrollo frontend a medida en React 19, optimización de velocidad Core Web Vitals, estructuración para motores de búsqueda (SEO) y visibilidad en modelos de inteligencia artificial (GEO/AEO). Cada proyecto se rige por una cotización detallada previa que define entregables, especificaciones técnicas y plazos acordados.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">2. Propiedad Intelectual y Código Fuente</h2>
            <p>
              Una vez completado el pago total pactado en la cotización, todos los derechos sobre el diseño final, contenidos personalizados y código fuente desarrollado se transfieren íntegramente al cliente. El cliente tiene plena libertad para alojar, modificar o migrar su plataforma digital sin restricciones.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">3. Esquema de Pagos y Entregas</h2>
            <p>
              Los proyectos se ejecutan habitualmente bajo un esquema de 50% de anticipo para iniciar la arquitectura y desarrollo técnico, y el 50% restante contra entrega final y publicación en producción tras aprobación del cliente.
            </p>
          </div>

          <div>
            <h2 class="text-lg font-medium text-black mb-2">4. Garantía Técnica</h2>
            <p>
              Todos los proyectos desarrollados cuentan con 30 días calendario de soporte post-lanzamiento para corregir fallos técnicos o inconsistencias respecto a lo pactado en la propuesta inicial, garantizando que el sitio web opere con total estabilidad.
            </p>
          </div>
        </section>

        <footer class="mt-16 pt-8 border-t border-black/10 text-xs text-black/60">
          <span>JP Studios · Santiago de Cali, Colombia</span> · <span>hola@jpchacon.com</span>
        </footer>
      </article>
    `,
  },
  {
    route: 'auditar-posicionamiento',
    title: 'Auditor de Visibilidad en Google | Diagnóstico de Posicionamiento — JP Studios',
    description: 'Herramienta de auditoría empírica para comprobar si tu página web está indexada en Google, figura en los primeros resultados locales o es invisible para tus clientes.',
    canonical: 'https://jpchacon.com/auditar-posicionamiento',
    breadcrumbName: 'Auditoría en Google',
    faqItems: [
      {
        question: '¿Cómo sé si mi página web está indexada en Google?',
        answer: 'Realizando una búsqueda con el operador site:tuempresa.com en Google. Si Google no arroja resultados, el sitio no está en el índice y ningún cliente podrá encontrarte de forma orgánica.'
      },
      {
        question: '¿Por qué mi empresa no aparece en los primeros lugares de Google Maps?',
        answer: 'Generalmente se debe a falta de marcado semántico Schema.org (LocalBusiness), inconsistencias en el perfil de Google Business (NAP) o bajas métricas de rendimiento en Core Web Vitals.'
      }
    ],
    h1: 'Auditor de Visibilidad en Google y Diagnóstico de Posicionamiento Local',
    mainHtml: `
      <article class="max-w-4xl mx-auto px-6 py-16 sm:py-24 text-left font-sans">
        <header class="mb-12 border-b border-black/10 pb-8">
          <a href="/" class="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-black/60 hover:text-black mb-6">
            ← Volver al inicio
          </a>
          <h1 class="text-3xl sm:text-5xl font-normal tracking-tight text-black leading-tight mb-4">
            Auditor de Visibilidad en Google & Diagnóstico Web
          </h1>
          <p class="text-sm font-mono text-black/70">Herramienta empírica oficial para evaluar indexación, competencia local en Cali y Core Web Vitals</p>
        </header>

        <section class="space-y-8 text-sm text-black/80 leading-relaxed">
          <div>
            <h2 class="text-lg font-medium text-black mb-2">1. Prueba de Existencia en Googlebot (site:)</h2>
            <p>
              Comprueba de forma directa si el motor de búsqueda de Google tiene rastreada e indexada tu URL principal y páginas internas. Sin indexación activa, el tráfico orgánico es cero.
            </p>
          </div>
          <div>
            <h2 class="text-lg font-medium text-black mb-2">2. Competencia en Google Maps y Búsqueda Local</h2>
            <p>
              Evalúa si tu negocio compite en el paquete de 3 resultados destacados de Google Maps en Cali o si la cuota de mercado la capturan competidores con mejor marcado.
            </p>
          </div>
          <div>
            <h2 class="text-lg font-medium text-black mb-2">3. Marcado de Datos Estructurados (Schema.org)</h2>
            <p>
              Verifica si tu sitio provee entidades ricas a motores de búsqueda y asistentes de Inteligencia Artificial (ChatGPT, Gemini, Perplexity).
            </p>
          </div>
          <div>
            <h2 class="text-lg font-medium text-black mb-2">4. Velocidad Móvil en Google PageSpeed</h2>
            <p>
              Mide el First Contentful Paint y la interactividad en dispositivos móviles para evitar pérdidas de conversión por tiempos de carga lentos.
            </p>
          </div>
        </section>

        <footer class="mt-16 pt-8 border-t border-black/10 text-xs text-black/60">
          <span>JP Studios · Santiago de Cali, Colombia</span> · <span>hola@jpchacon.com</span>
        </footer>
      </article>
    `,
  },
  {
    route: 'cuanto-cuesta-una-pagina-web-en-colombia',
    title: '¿Cuánto cuesta una página web en Colombia? | JP Studios',
    description: 'Tarifas 2026 sobre cuánto cuesta una página web en Colombia. Precios de dominio, hosting y desarrollo a medida, sin costos ocultos ni mensualidades forzadas.',
    canonical: 'https://jpchacon.com/cuanto-cuesta-una-pagina-web-en-colombia',
    breadcrumbName: 'Precios Páginas Web Colombia',
    faqItems: [
      {
        question: '¿Cuánto cobran por hacer una página web en Colombia?',
        answer: 'En Colombia, el costo promedio de una página web profesional oscila entre $1.500.000 y $4.000.000 COP para desarrollos a la medida optimizados para convertir y posicionar en Google. Existen plantillas básicas desde $400.000 COP y plataformas empresariales complejas que superan los $10.000.000 COP.'
      },
      {
        question: '¿Cuánto vale el hosting y el dominio en Colombia al año?',
        answer: 'Un dominio comercial (.com o .co) cuesta entre $60.000 y $120.000 COP anuales. El hosting tradicional para WordPress ronda entre $250.000 y $700.000 COP al año. En JP Studios, al construir en React 19 serverless en Cloudflare, el costo de hospedaje es de $0 COP al mes.'
      },
      {
        question: '¿Es obligatorio pagar mensualidades para que mi página web funcione?',
        answer: 'No. En JP Studios tu página web se entrega con código limpio y arquitectura autosuficiente: es 100% de tu empresa y no requiere pagos mensuales obligatorios para seguir activa. No cobramos tarifas forzadas de permanencia técnica ni licencias recurrentes.'
      },
      {
        question: '¿Qué incluye el servicio de mantenimiento y optimización mensual?',
        answer: 'Ofrecemos un plan opcional de crecimiento continuo para empresas que buscan un aliado técnico permanente. Incluye monitoreo continuo en Google Search Console y Maps, creación de nuevas secciones comerciales, optimizaciones de velocidad y soporte prioritario directo por WhatsApp.'
      },
      {
        question: '¿Por qué hay páginas de $400.000 y otras de más de $3.000.000?',
        answer: 'La diferencia reside en la tecnología y el retorno comercial. Una web económica de $400.000 COP suele ser una plantilla prefabricada que tarda más de 5 segundos en celulares y no posiciona en Google. Una web a medida de más de $2.000.000 COP carga en menos de 2.5 segundos (< 2.5s), tiene marcado Schema.org local y convierte visitas en clientes reales.'
      }
    ],
    h1: '¿Cuánto cuesta una página web en Colombia? Precios reales y guía completa 2026.',
    mainHtml: `
      <main class="relative min-h-screen bg-transparent text-slate-100 overflow-hidden font-sans selection:bg-cyan-500 selection:text-slate-950">
        <header class="relative z-10 pt-32 pb-12 sm:pt-40 sm:pb-16 max-w-[680px] mx-auto px-4 sm:px-6">
          <nav aria-label="Miga de pan" class="mb-6 flex flex-wrap items-center gap-2 text-xs font-sans text-slate-400">
            <a href="/" class="hover:text-white transition-colors">Inicio</a>
            <span class="text-slate-600">/</span>
            <span class="text-slate-200 font-semibold">Precios Web Colombia 2026</span>
          </nav>
          <h1 class="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.035em] text-white leading-[1.12] mb-6">
            ¿Cuánto cuesta una página web en Colombia? Precios reales y guía completa 2026.
          </h1>
          <div class="pt-4 pb-6 border-y border-white/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-slate-400">
            <div class="flex items-center gap-3">
              <img src="/juan-pablo-chacon.jpg" alt="Juan Pablo Chacón" width="36" height="36" loading="lazy" decoding="async" class="w-9 h-9 rounded-full object-cover border border-white/20 shrink-0" />
              <div>
                <div class="text-white font-medium text-xs">Por Juan Pablo Chacón</div>
                <div class="text-xs text-slate-400">Fundador &amp; Diseñador Web en JP Studios</div>
              </div>
            </div>
            <div class="flex items-center gap-3 text-slate-400 text-xs">
              <span>Actualizado: 2026</span>
              <span class="text-slate-600">•</span>
              <span>8 min de lectura</span>
            </div>
          </div>
          <div class="pt-8 space-y-5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-prose">
            <p>
              Si estás buscando crear una página web para tu empresa en Colombia, es muy probable que te hayas encontrado con un panorama confuso: mientras un diseñador independiente te ofrece una web por $400.000 COP en tres días, una agencia de publicidad te cotiza la misma solicitud en $8.000.000 COP con un plazo de dos meses.
            </p>
            <p>
              ¿A qué se debe semejante disparidad de precios? ¿Por qué los presupuestos varían tanto y qué estás pagando realmente en cada caso?
            </p>
            <p>
              La respuesta corta es que en el mercado digital no existe un único producto llamado &ldquo;página web&rdquo;. Comprar una plantilla prefabricada que tarda 5 segundos en abrir en celulares y que nadie encuentra en Google no es lo mismo que encargar una herramienta de ventas a la medida, diseñada para posicionar de primero en tu ciudad y recibir contactos directos en WhatsApp todos los días.
            </p>
            <div class="my-6 pl-5 border-l-2 border-slate-600 text-slate-200 text-sm sm:text-base italic leading-relaxed">
              &ldquo;Para el 90% de las empresas y profesionales en Colombia, pagar más de $4.000.000 COP por un sitio informativo es un sobrecosto innecesario, pero pagar menos de $1.000.000 COP suele ser una pérdida de dinero en un folleto digital invisible que nadie encontrará.&rdquo;
            </div>
            <p>
              En esta guía práctica analizamos componente por componente cuánto vale realmente el dominio, el hosting, el diseño y el mantenimiento técnico para 2026, con tarifas transparentes y sin sorpresas de última hora.
            </p>
          </div>
        </header>
        <section id="tarifas-jp" class="relative z-10 max-w-4xl mx-auto px-4 py-14 text-slate-300">
          <h2 class="text-2xl font-extrabold text-white">Tarifas de referencia de JP Studios</h2>
          <ul class="mt-5 space-y-3">
            <li>Landing page: $1.500.000 COP de inversión inicial.</li>
            <li>Web corporativa: $2.500.000 a $3.500.000 COP de inversión inicial.</li>
            <li>Plataforma a medida: desde $4.000.000 COP. Una tienda depende del catálogo, inventario, pagos e integraciones.</li>
          </ul>
          <p class="mt-5">El alojamiento estático puede usar el plan gratuito de Cloudflare dentro de sus límites. El dominio se renueva por separado. El mantenimiento es opcional y se cotiza según las tareas.</p>
          <a class="inline-block mt-5 text-cyan-400 underline" href="https://wa.me/573177371301?text=Hola%20Juan%20Pablo%2C%20quiero%20cotizar%20una%20p%C3%A1gina%20web">Solicitar cotización por WhatsApp</a>
        </section>
      </main>
    `,
  },
];

for (const page of pages) {
  const targetDir = path.join(distDir, page.route);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  let html = baseHtml;
  // Replace Title
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${page.title}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${page.description}" />`
  );

  // Replace og:title & twitter:title
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${page.title}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${page.title}" />`
  );

  // Replace og:description & twitter:description
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${page.description}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${page.description}" />`
  );

  // Replace canonical & og:url
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${page.canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${page.canonical}" />`
  );

  // Remove cross-page hreflang tags inherited from index.html (subpages are monolingual Spanish without localized alternates; prevents conflicting return-tag signals pointing to root)
  html = html.replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>\s*/gi, '');

  // Inject or replace dedicated semantic static content for this subpage
  if (page.mainHtml) {
    if (page.route === 'cuanto-cuesta-una-pagina-web-en-colombia') {
      // Do not inject modulepreload for chunk to keep initial 500kbps bandwidth 100% focused on critical CSS
      // Replace main hero with nocturnal masthead and content
      html = html.replace(/<main class="relative z-10 overflow-x-hidden">[\s\S]*?<\/main>/i, page.mainHtml);
    } else if (html.includes('<main class="relative z-10 overflow-x-hidden">')) {
      html = html.replace(/<main class="relative z-10 overflow-x-hidden">[\s\S]*?<\/main>/i, `<main>${page.mainHtml}</main>`);
    } else {
      html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root"><main>${page.mainHtml}</main></div>`);
    }
  }

  // Generate page-specific Schema.org JSON-LD (WebPage + tailored FAQPage matching visible content)
  const schemaGraph = [
    {
      "@type": "WebSite",
      "@id": "https://jpchacon.com/#website",
      "url": "https://jpchacon.com/",
      "name": "JP Studios",
      "alternateName": ["Juan Pablo Chacón", "Páginas Web Cali", "JP Studios Web Design", "jpchacon"],
      "description": "Estudio de diseño y desarrollo de páginas web en Cali. Sitios web ultrarrápidos para vender, aparecer en Google Maps y motores de Inteligencia Artificial (AEO & GEO).",
      "dateModified": "2026-09-26",
      "publisher": {
        "@id": "https://jpchacon.com/#organization"
      },
      "inLanguage": ["es-CO", "es", "en"]
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService", "Organization"],
      "@id": "https://jpchacon.com/#organization",
      "name": "JP Studios",
      "legalName": "JP Studios",
      "alternateName": [
        "Páginas Web Cali - JP Studios",
        "Juan Pablo Chacón Studio",
        "JP Studios Colombia",
        "JP Studios Diseño Web"
      ],
      "url": "https://jpchacon.com/",
      "logo": "https://jpchacon.com/google-business-logo.png",
      "image": [
        "https://jpchacon.com/google-business-logo.png",
        "https://jpchacon.com/og-image-v3.png"
      ],
      "description": "Diseño de páginas web en Cali y desarrollo a medida en React 19. Sitios ultrarrápidos para liderar en Google y multiplicar tus ventas.",
      "telephone": "+573177371301",
      "email": "hola@jpchacon.com",
      "priceRange": "$1.500.000 - $5.000.000 COP",
      "currenciesAccepted": "COP, USD",
      "paymentAccepted": "Cash, Credit Card, Bank Transfer, Nequi, Bancolombia",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Cali, Valle del Cauca",
        "addressLocality": "Cali",
        "addressRegion": "Valle del Cauca",
        "postalCode": "760001",
        "addressCountry": "CO"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 3.4516,
        "longitude": -76.5320
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Cali",
          "sameAs": "https://es.wikipedia.org/wiki/Cali"
        },
        {
          "@type": "Country",
          "name": "Colombia"
        }
      ],
      "sameAs": [
        "https://www.wikidata.org/wiki/Q51103",
        "https://es.wikipedia.org/wiki/Cali",
        "https://www.linkedin.com/in/juan-pablo-chacon-034457283/",
        "https://github.com/Juanpa571"
      ],
      "founder": {
        "@id": "https://jpchacon.com/#founder"
      }
    },
    {
      "@type": "Person",
      "@id": "https://jpchacon.com/#founder",
      "name": "Juan Pablo Chacón",
      "jobTitle": "Lead Web Engineer & Conversion Designer",
      "url": "https://jpchacon.com/",
      "sameAs": [
        "https://www.linkedin.com/in/juan-pablo-chacon-034457283/",
        "https://github.com/Juanpa571"
      ]
    },
    {
      "@type": "WebPage",
      "@id": `${page.canonical}#webpage`,
      "url": page.canonical,
      "name": page.title,
      "description": page.description,
      "isPartOf": {
        "@id": "https://jpchacon.com/#website"
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Inicio",
            "item": "https://jpchacon.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": page.breadcrumbName || page.title,
            "item": page.canonical
          }
        ]
      }
    }
  ];

  // Add Article schema for editorial pricing guide
  if (page.route === 'cuanto-cuesta-una-pagina-web-en-colombia') {
    schemaGraph.push({
      "@type": "Article",
      "@id": `${page.canonical}#article`,
      "isPartOf": {
        "@id": `${page.canonical}#webpage`
      },
      "headline": page.h1,
      "description": page.description,
      "inLanguage": "es-CO",
      "mainEntityOfPage": page.canonical,
      "datePublished": "2026-09-26T12:00:00Z",
      "dateModified": "2026-12-26",
      "author": {
        "@type": "Person",
        "@id": "https://jpchacon.com/#founder",
        "name": "Juan Pablo Chacón",
        "url": "https://jpchacon.com/"
      },
      "publisher": {
        "@id": "https://jpchacon.com/#organization"
      },
      "image": "https://jpchacon.com/og-image-v3.png"
    });
  }

  if (page.faqItems && page.faqItems.length > 0) {
    schemaGraph.push({
      "@type": "FAQPage",
      "@id": `${page.canonical}#faq`,
      "mainEntity": page.faqItems.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    });
  }

  const customJsonLd = `<script type="application/ld+json">\n${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": schemaGraph
  }, null, 2)}\n    </script>`;

  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, customJsonLd);

  const targetFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFile, html, 'utf-8');
  console.log(`Generated: ${page.route}/index.html`);

  const flatTargetFile = path.join(distDir, `${page.route}.html`);
  fs.writeFileSync(flatTargetFile, html, 'utf-8');
  console.log(`Generated: ${page.route}.html`);
}

// Ensure .well-known/ai-catalog.json, ard.json and ai-catalog.json are present in dist
const publicDir = path.resolve(__dirname, '../public');
const wellKnownDistDir = path.join(distDir, '.well-known');
if (!fs.existsSync(wellKnownDistDir)) {
  fs.mkdirSync(wellKnownDistDir, { recursive: true });
}

for (const name of ['ai-catalog.json', 'ard.json']) {
  const srcWellKnown = path.join(publicDir, '.well-known', name);
  if (fs.existsSync(srcWellKnown)) {
    fs.copyFileSync(srcWellKnown, path.join(wellKnownDistDir, name));
    console.log(`Copied: dist/.well-known/${name}`);
  }

  const srcRoot = path.join(publicDir, name);
  if (fs.existsSync(srcRoot)) {
    fs.copyFileSync(srcRoot, path.join(distDir, name));
    console.log(`Copied: dist/${name}`);
  }
}
