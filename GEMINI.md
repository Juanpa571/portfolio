# Directrices del Proyecto Portfolio

## Hosting y Flujo de Despliegue
- **Proveedor:** Cloudflare Pages (conectado al repositorio de GitHub).
- **Prohibición:** Prohibido mencionar, empaquetar o sugerir Netlify o Netlify Drop.
- **Workflow de Entrega y Control de Despliegue (REGLA ESTRICTA):**
  1. **Trabajo en Copia de Seguridad / Local:** Todo cambio se desarrolla y prueba primero en una copia de seguridad o en el entorno local (`D:\projects\portfolio-dev` o servidor dev local), SIN alterar la rama remota de producción.
  2. **Verificación Local Obligatoria:** Verificar build y tipos localmente (`npm run build`).
  3. **Revisión y Aprobación del Usuario:** Presentar los cambios al usuario para su revisión y prueba en el preview local.
  4. **Cero Push Autónomo:** Queda TERMINANTEMENTE PROHIBIDO ejecutar `git push` o subir cambios a GitHub por iniciativa propia.
  5. **Orden Explícita Requerida:** ÚNICAMENTE cuando el usuario apruebe los cambios y diga EXPLÍCITAMENTE que se suban los cambios a GitHub (ej. "sube los cambios", "haz push a github"), se procederá a realizar el commit y push al repositorio para que Cloudflare ejecute el despliegue automático.

## Protocolo y Normas Estrictas de Prospección B2B y Redacción de Correos (Anti-Alucinación)

1. **Prohibición Total de Alucinar Competidores o Rankings:**
   - Queda estrictamente PROHIBIDO inventar que una empresa "está perdiendo contratos con [Competidor]" o que "[Competidor] se está llevando la visibilidad principal" a menos que se haya comprobado en vivo en Google Search y Google Maps que ese competidor existe, opera en la misma ciudad y rankea por encima de ellos.
   - Si no se ha verificado manualmente la SERP de un competidor en la ciudad exacta del prospecto, NUNCA citar competidores con nombre propio. Basar la auditoría exclusivamente en datos técnicos propios y objetivos del sitio web auditado (ej. tiempo de carga PageSpeed, captchas obsoletos, falta de marcado Schema.org, problemas de conversión móvil).

2. **Verificación Geográfica Obligatoria (Cero Cruce de Ciudades):**
   - Es obligatorio verificar la ciudad sede y área real de cobertura del prospecto (a través de su pie de página, página de contacto, indicativo telefónico o RUES) antes de redactar cualquier mensaje.
   - Queda terminantemente prohibido asumir o cruzar ubicaciones arbitrariamente (ej. colocar Bogotá a una empresa cuya sede y mercado principal es Medellín o Cali).

3. **Filtro de Calificación Técnica Previa (No Vender a Quien No lo Necesita):**
   - Antes de incluir a una empresa en una campaña o prometer mejoras, se debe auditar mínimamente su estado digital: si la empresa ya cuenta con una web rápida, actualizada, con SEO 100/100 y rankeando #1 o #2 en su ciudad, NO se debe prospectar para venta de rediseño web completo.
   - Prospectar únicamente empresas con dolores reales, evidentes y demostrables (webs lentas >5s, sin Schema, formularios rotos o con fricción matemática, tecnología obsoleta como Divi antiguo o Thin Content evidente).

4. **Identidad y Canales Oficiales Intocables:**
   - El único número oficial de WhatsApp para prospección y contacto de Juan Pablo Chacón es **+57 317 737 1301**. Queda terminantemente prohibido inventar o sugerir cualquier otro número ficticio o placeholder.
   - Remitente oficial: `Juan Pablo Chacón <hola@jpchacon.com>`. Web oficial: `https://jpchacon.com`.

5. **Identidad Unipersonal Estricta (Prohibido Hablar en Plural):**
   - Juan Pablo Chacón / JP Studios es única y exclusivamente un **estudio independiente operado por una sola persona** ("yo analicé", "yo construyo", "mi enfoque", "diseño y desarrollo").
   - Queda TERMINANTEMENTE PROHIBIDO hablar en primera persona del plural (*"nosotros hacemos"*, *"nuestro equipo"*, *"resolvemos"*, *"te ofrecemos"*). Toda comunicación, guion, correo, mensaje de WhatsApp o diagnóstico debe redactarse estrictamente en singular, reflejando el trato directo, honesto y transparente de un desarrollador independiente con el cliente.

6. **Métrica Real de Velocidad Web (<2.5s) y Cero Cifras Infladas:**
   - La métrica oficial, real y verificable de rendimiento de JP Studios es **menos de 2.5 segundos (`< 2.5s`)**.
   - Queda TERMINANTEMENTE PROHIBIDO inventar o prometer tiempos de carga de *"menos de 1 segundo"*, *"0.8 segundos"* o cualquier otra cifra inflada. Toda referencia a velocidad debe ceñirse con honestidad técnica a la promesa real: **carga rápida en menos de 2.5 segundos (`< 2.5s`)**.

7. **Verificación Estricta y Obligatoria de Correos y Entregabilidad (Cero Rebotes / Anti-Bounce):**
   - **Mandato Universal de Triple Candado:** Aplica de forma retroactiva a TODOS los prospectos ya investigados en la base de datos y a TODOS los que se investiguen en el futuro. Queda terminantemente PROHIBIDO despachar correos o almacenar prospectos como "listos para envío" sin pasar antes por los **3 Candados de Verificación**:
     1. **Candado Web (HTTP 200 OK y Sitio Vivo):** Verificar mediante petición HTTP/HTTPS que la página web esté activa y cargando contenido legítimo. Descartar de inmediato dominios caídos, pantallas de *Account Suspended*, *Cpanel Default Page*, *Hosting Vencido*, o páginas de dominios en venta/aparcados.
     2. **Candado DNS MX Activo y Resoluble:** Verificar que el dominio del correo tenga registros MX válidos y servidores de correo autorizados activos en DNS.
     3. **Filtro Estricto de Correo Visible en la Web (Presencia Real en HTML):**
        - **Obligación de Correo Visible:** El correo electrónico DEBE estar publicado y visible de forma explícita en el sitio web del prospecto (pie de página, barra superior o sección de contacto/cotizaciones). Queda terminantemente PROHIBIDO deducir, adivinar o asumir correos estándar tipo `contacto@dominio.com` o `ventas@dominio.com` si no aparecen en el código HTML de la página web. Si la empresa no publica un correo en su web, NO se envía correo electrónico.
        - **Buzones Departamentales Reales:** Priorizar los correos comerciales activos encontrados en la web (`ventas@`, `comercial@`, `gerencia@`, `cotizaciones@` o nombres propios corporativos).
        - **Prohibición de Alias Técnicos:** Prohibido terminantemente enviar a alias obsoletos o de riesgo (`webmaster@`, `admin@`, `root@`, `postmaster@`) o buzones dummy (`empresa.com`, `doe.com`).
        - **Cero Rebotes por Inexistencia:** Descartar de inmediato buzones que no existan o devuelvan rechazos de política (DBEB de Microsoft Exchange, 550 NoSuchUser).
   - **Depuración Obligatoria de Bases de Datos:** Antes de reactivar o despachar lotes de cualquier lista existente (`prospectos_master_*.json`, `pipeline_*.json`, etc.), la base debe ser auditada y filtrada mediante un script automatizado que ejecute este Cuádruple Candado (Web Viva + DNS MX + Presencia Real en HTML + Buzón Válido), descartando las entradas que fallen y generando una lista limpia certificada.

8. **Foco en Dolores Reales vs. Tareas Genéricas y Lenguaje Simple (Cero "Botones de WhatsApp"):**
   - **Prohibido vender comodidades genéricas:** Queda terminantemente PROHIBIDO usar como argumento de venta o propuesta de valor frases triviales como *"colocar botones directos a WhatsApp"* o *"poner enlaces de contacto"*, ya que cualquier persona o creador novato puede poner un botón y no justifica el valor de un servicio profesional.
   - **Propuesta de valor orientada a conversión real:** En su lugar, formular la solución desde la arquitectura y el resultado comercial tangible: *"estructuro las secciones de la página web para que tengan la mayor probabilidad de que un visitante termine contactándose con ustedes"* o *"diseño el recorrido del usuario para convertir visitas frías en cotizaciones reales"*.
   - **Lenguaje simple y dolores que de verdad duelan:** Hablar en términos cotidianos que cualquier dueño de empresa o gerente entienda de inmediato, atacando los dolores reales del negocio (clientes que se van con la competencia porque la web no abre rápido, información técnica imposible de leer en celulares, catálogos pesados en PDF que nadie descarga, falta de posicionamiento en Google cuando buscan su servicio en su ciudad).






9. **Regla Estricta de Cero Duplicidad por Dominio / Empresa (Anti-Overlap Mandate):**
   - **Prohibición Total de Recontactar la Misma Empresa en el Mismo Lote o el Mismo Día:** Queda terminantemente PROHIBIDO enviar más de un correo electrónico a la misma empresa (mismo dominio raíz o misma razón social) en la misma jornada o en lotes sucesivos de prospección en frío, sin importar si los correos electrónicos o asesores son distintos (ej. enviar a entas@ y a comercial@ o a dos asesores distintos de la misma empresa).
   - **Candado de Dominio Raíz Único (Filtro Anti-Colisión Obligatorio):** Antes de certificar, empaquetar o autorizar cualquier lote para despacho, es OBLIGATORIO cruzar la lista contra el histórico completo de despachos (prospectos_despachados_hoy.json, destinatarios_reales_gmail.json y bases previas) a nivel de **DOMINIO RAÍZ NORMALIZADO** (ej. empresa.com.co). Si el dominio ya fue contactado hoy o en los últimos 30 días, la empresa DEBE ser descartada de inmediato del lote.
   - **Cero Duplicados Internos en el Mismo Lote:** Dentro de un mismo archivo o lote de prospección (lote_*.json), no puede existir más de un registro con el mismo dominio raíz o mismo nombre de empresa.
   - **Filtro Anti-Proveedores de Infraestructura (Cero Correos de Registradores o Hosting):** Queda estrictamente PROHIBIDO enviar correos a buzones pertenecientes a empresas de hosting, registradores de dominios o plataformas aparcadas (ej. @mi.com.co, @godaddy.com, @hostinger.com, @cpanel.net, @wordpress.com, etc.). Si la web de un prospecto muestra el contacto del proveedor de infraestructura o hosting en lugar del correo de la empresa, debe ser descartado inmediatamente.

10. **Mandato de Servicio Principal (SEO y Posicionamiento en Google vs. Obsesión Técnica de Velocidad):**
    - **El Servicio Principal es el SEO y la Captación de Clientes en Google:** Lo que se vende a los empresarios y dueños de negocio es APARECER EN GOOGLE, posicionar por encima de la competencia en su ciudad y captar cotizaciones corporativas que hoy se están perdiendo.
    - **Degradación de la Velocidad (< 2.5s) a Característica Secundaria Silenciosa:** Queda TERMINANTEMENTE PROHIBIDO obsesionarse con la métrica de velocidad < 2.5s o ponerla como el gancho principal de venta. Al dueño de un negocio no le importa si su página web es más rápida si no tiene tráfico ni clientes. La velocidad es únicamente un requisito técnico silencioso para ayudar al SEO, NUNCA el titular ni la propuesta de valor principal.
    - **Prohibición Total de Anglicismos Pretenciosos y Jerga Técnica Inútil:** Queda estrictamente PROHIBIDO usar anglicismos de escuela de negocios (ej. *trade-off*, *pipeline*, *framework*, *pain point*) o tecnicismos de programador que confundan al cliente (ej. *Schema.org*, *scripts bloqueantes*, *render tree*). La comunicación con clientes debe ser 100% en español claro, directo, cotidiano y enfocado en la plata que están dejando sobre la mesa porque Google muestra a su competencia en lugar de a ellos.

11. **Estándar de Videos de Auditoría y Consumo de ElevenLabs (Máximo 1.5 Minutos / 90s):**
    - **Duración Máxima Estricta de 1.5 Minutos (90 segundos):** Todo video de diagnóstico o auditoría para prospectos debe durar como máximo 1 minuto y medio (90 segundos). En correos y mensajes de prospección se promete explícitamente: *"un video corto de 1 minuto y medio"* (o *"90 segundos"*), reduciendo la fricción del prospecto para verlo.
    - **Control de Caracteres y Créditos de ElevenLabs:** Los guiones para la voz de ElevenLabs deben diseñarse con una extensión máxima de 150 a 180 palabras (máximo ~1,100 caracteres), garantizando un ritmo ágil de lectura, máxima retención del tomador de decisiones y blindando el consumo de créditos de la API de ElevenLabs.
    - **Estructura Rápida de 90s:** 15s de apertura al dolor en Google, 45s mostrando en pantalla la búsqueda o término que se está llevando la competencia, y 30s mostrando cómo estructurar la web para que Google empiece a mandarles las cotizaciones a ellos.
