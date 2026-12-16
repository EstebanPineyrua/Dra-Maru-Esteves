# Diseño UX/UI — Dra. Maru Esteves (Centro de Estética)

Diseño en Figma (sin código funcional) de tres piezas: sitio web público, flujo de turnos del cliente y panel administrativo de escritorio.

**Archivo de Figma:** https://www.figma.com/design/mFAPnU41U84EBw83uCr9Jc

## Estado actual: parcial, bloqueado por un límite de cuenta de Figma

El plan de Figma conectado (**Starter**, asiento **View**) tiene un tope de **20 llamadas por mes** al servidor MCP (confirmado en la documentación oficial de Figma: https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/). No es un límite por minuto/hora que se resetea pronto — es mensual, y ya se consumió construyendo el sistema de diseño y la primera pantalla.

**Para continuar hay dos caminos:**
1. Actualizar el asiento del equipo a **Full/Dev** en un plan **Professional** o superior (eso sube el límite a 200 llamadas/día, 10/min).
2. Esperar a que se renueve la cuota mensual (Figma no publica la fecha exacta de renovación).

Mientras tanto, queda documentado acá todo lo que sí se construyó y lo que falta, para retomar sin perder contexto.

## Qué se construyó

### Páginas del archivo de Figma
El plan Starter además limita el archivo a **3 páginas en total**, así que se consolidó así:

1. **Cover & Sistema de Diseño** — portada + fundamentos (tokens, tipografía, componentes).
2. **Sitio Web & Turnos** — todas las pantallas del sitio público y del flujo de turnos, como frames lado a lado.
3. **Panel Admin** — todas las pantallas del panel administrativo (vacía por ahora).

### Sistema de diseño (completo)

**Paleta de color** (colección de variables "Color"):
- Marca: `color/brand/taupe` #A89385, `taupe-dark` #8A7A6D, `blush` #E8D9CF
- Fondos: `color/bg/cream` #F5F1EC, `color/bg/white` #FFFFFF
- Texto: `color/text/primary` #3D3530, `secondary` #8A7D72, `on-brand` #FFFFFF
- Borde: `color/border/default` #E3DCD3
- Estados (panel admin): `success` (confirmado), `pending` (pendiente), `danger` (vencido) — bg + texto cada uno

**Tipografía:** Cormorant Garamond (serif, para títulos — coherente con el monograma del logo) + Work Sans (sans, para cuerpo y UI). Estilos de texto creados: Display/Hero, Heading/H1·H2·H3, Body/Default·Small, Caption/Tracked, Button/Label, Nav/Label.

**Espaciado y radios:** colecciones `Spacing` (xs–3xl) y `Radius` (sm/md/lg/full), todo vinculado como variables (no valores sueltos).

**Efecto:** `Shadow/Card` (sombra suave para tarjetas).

**Componentes reutilizables:**
- `Button` (variantes Style=Primary/Secondary/Ghost × Size=Default/Small)
- `Badge` (variantes Status=Confirmado/Pendiente/Vencido — para el control de transferencias del panel admin)
- `Category Tab` (Default/Active — para filtrar categorías de servicios)
- `Input/Text` (campo con label)
- `Media/Placeholder` (bloque reemplazable por fotografía real)
- `Nav/Desktop` y `Nav/Mobile` (header del sitio)
- `Footer/Desktop`
- `Admin/Sidebar` (nav lateral del panel, estilo app de escritorio Mac)

### Pantallas de contenido construidas

- **Inicio — Desktop (1440px):** nav, hero (con el texto institucional del cliente), "Por qué elegirnos" (tecnología de última generación / protocolos personalizados / equipo profesional), categorías destacadas (Rostro, Cuerpo, Uñas, Cejas y Pestañas), testimonios (contenido placeholder), banner de ubicación en Concordia + CTA de WhatsApp + mapa placeholder, footer.

## Qué falta (bloqueado por el límite de Figma)

- **Inicio — Mobile**
- **Quiénes somos** (desktop + mobile)
- **Qué hacemos** — listado de servicios con precios (desktop + mobile)
- **Contacto** (desktop + mobile)
- **Flujo de turnos del cliente** (5 pantallas): elegir servicio → elegir profesional → ver precio → pantalla de seña (transferencia a alias, 50%, estado "pendiente de confirmación") → confirmación del turno
- **Panel administrativo** (estilo app de escritorio Mac, no responsive): gestión de empleados, servicios por empleado, gestión de precios, agenda de turnos, control de transferencias/señas (quién transfirió, quién falta, marcar "pago confirmado" manualmente, turnos confirmados vs. pendientes)

## Datos que faltan del cliente (se usó contenido placeholder, fácil de editar en Figma)

- Precios reales de cada tratamiento
- Nombres de los empleados/profesionales y qué servicio hace cada uno
- Teléfono / WhatsApp real
- Horarios de atención
- Alias bancario real para la transferencia de seña
- Testimonios reales de pacientes (se usaron 3 de ejemplo)
- Fotografía real (todas las imágenes son bloques placeholder "Foto / Imagen", listos para reemplazar)

## Contenido ya confirmado y usado

- Texto institucional (misión) provisto por el cliente, usado en el hero y en el banner de ubicación.
- Categorías y tratamientos reales: Cejas y Pestañas (Micropigmentación), Uñas (Soft Gel, Semipermanente, Kapping, Esculpidas, Tradicional, Retirado/Arreglo, Belleza de manos y pies), Masajes (Yoga Facial, Reiki, Drenaje Linfático), Tratamientos cosmetológicos faciales (Hifu Facial), Tratamientos Corporales (Hifu Corporal/Liposonix, Depilación definitiva Láser Candela).
- Ubicación: 1ro de Mayo 301, Concordia, Entre Ríos, Argentina.
- Instagram: @maruesteves.estetica.
- Identidad del logo (monograma "ME" en taupe, script delicado) usada como base de la paleta y tipografía.
- Seña del turno: transferencia bancaria a un alias por el 50% del precio, verificación manual (no hay cobro automatizado todavía).

## Decisiones de diseño

- Dirección visual "Spa Boutique Minimalista": paleta cálida neutra, mucho espacio en blanco, tipografía editorial — elegido por ser coherente con el logo existente y el tono del Instagram del consultorio, en vez de un estilo más clínico-frío o de lujo oscuro (opciones descartadas con el cliente).
- 3 páginas de Figma (en vez de una por grupo de pantallas) por el límite del plan Starter.
