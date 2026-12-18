# Diseño UX/UI — Dra. Maru Esteves (Centro de Estética)

Diseño de tres piezas: sitio web público, flujo de turnos del cliente y panel administrativo de escritorio. Es solo diseño/maqueta (UX/UI), sin código funcional ni lógica de negocio real.

**Archivo de Figma (parcial — ver más abajo):** https://www.figma.com/design/mFAPnU41U84EBw83uCr9Jc

**Maqueta local HTML/CSS (completa, las 16 pantallas):** `mockup/` en este repo. Abrí `mockup/mapa-del-sitio.html` en el navegador para ver el índice con todas las pantallas. No requiere servidor: funciona abriendo los archivos directamente (`file://`), o serviéndolos con cualquier servidor estático.

La maqueta local se hizo porque el avance en Figma quedó bloqueado por el límite mensual de llamadas del plan Starter (ver abajo). Usa el mismo sistema de diseño (colores, tipografía, componentes) que ya se había definido en Figma, y cubre las 16 pantallas de las tres piezas, con interacciones de UI simuladas en JavaScript (sin backend): tabs de categorías, selección de servicio/profesional en el flujo de turnos, estados de botones. Es responsive de verdad (no hace falta frame aparte por breakpoint): redimensioná la ventana del navegador para ver el comportamiento mobile del sitio público y del flujo de turnos. El panel admin es de ancho fijo (no responsive), como corresponde a una app de escritorio.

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

## Pantallas de la maqueta local (`mockup/`)

**1 · Sitio web público** (responsive, redimensionar para ver mobile)
- `index.html` — Inicio
- `quienes-somos.html` — Quiénes somos
- `servicios.html` — Qué hacemos (servicios + precios, con tabs por categoría: Rostro, Cuerpo, Uñas, Cejas y Pestañas, Bienestar)
- `contacto.html` — Contacto

**2 · Flujo de turnos del cliente** (responsive, pensado mobile-first)
- `turno-1-servicio.html` — Elegir servicio
- `turno-2-profesional.html` — Elegir profesional
- `turno-3-resumen.html` — Resumen y precio
- `turno-4-sena.html` — Seña por transferencia (alias + 50% + estado "pendiente de confirmación")
- `turno-5-confirmacion.html` — Confirmación del turno

**3 · Panel administrativo** (ancho fijo, estilo app de escritorio Mac)
- `admin-dashboard.html` — Dashboard
- `admin-empleados.html` — Empleados
- `admin-servicios.html` — Servicios por empleado
- `admin-precios.html` — Precios
- `admin-agenda.html` — Agenda semanal
- `admin-transferencias.html` — Transferencias / Señas (quién transfirió, quién falta, marcar "pago confirmado" manualmente)

## Qué falta todavía en el archivo de Figma (bloqueado por el límite de Figma)

- **Inicio — Mobile**
- **Quiénes somos** (desktop + mobile)
- **Qué hacemos** — listado de servicios con precios (desktop + mobile)
- **Contacto** (desktop + mobile)
- **Flujo de turnos del cliente** (5 pantallas): elegir servicio → elegir profesional → ver precio → pantalla de seña (transferencia a alias, 50%, estado "pendiente de confirmación") → confirmación del turno
- **Panel administrativo** (estilo app de escritorio Mac, no responsive): gestión de empleados, servicios por empleado, gestión de precios, agenda de turnos, control de transferencias/señas (quién transfirió, quién falta, marcar "pago confirmado" manualmente, turnos confirmados vs. pendientes)

## Datos que faltan del cliente (se usó contenido de ejemplo, fácil de editar en Figma)

- Precios reales de cada tratamiento (se cargaron precios de ejemplo realistas para que la maqueta se vea terminada)
- Nombres de los empleados/profesionales y qué servicio hace cada uno (se usó un elenco de ejemplo de 5 profesionales, reutilizado de forma consistente en todas las pantallas)
- Teléfono / WhatsApp real (se usó un número de ejemplo)
- Horarios de atención (se usó un horario de ejemplo)
- Alias bancario real para la transferencia de seña (se usó un alias de ejemplo)
- Testimonios reales de pacientes (se usaron 3 de ejemplo)
- Fotografía real: se generaron fotos de stock con IA (Figma AI, vía `generate_image`) para los lugares donde no había foto — hero de Inicio, las 4 tarjetas de categoría, retrato de la Dra. Esteves (ilustrativo, sin parecido real) y 4 fotos de instalaciones. Están en `mockup/assets/` (`hero-spa.png`, `cat-*.png`, `doctor-portrait.png`, `instalacion-*.png`) listas para reemplazar por fotografía real del consultorio apenas esté disponible. Index.html y quienes-somos.html incluyen una nota visible aclarando que esas fotos son ilustrativas.

## Contenido ya confirmado y usado

- Texto institucional (misión) provisto por el cliente, usado en el hero y en el banner de ubicación.
- Categorías y tratamientos reales: Cejas y Pestañas (Micropigmentación), Uñas (Soft Gel, Semipermanente, Kapping, Esculpidas, Tradicional, Retirado/Arreglo, Belleza de manos y pies), Masajes/Bienestar (Yoga Facial, Reiki, Drenaje Linfático), Tratamientos Corporales (Hifu Corporal/Liposonix, Depilación definitiva Láser Candela).
- **Catálogo de Rostro y Cuerpo ampliado desde las dos carpetas de Drive** que había compartido el cliente: no eran fotos sueltas, sino gráficas de Instagram ("Historia de Instagram...") con el nombre y la descripción de cada tratamiento. De ahí se sacaron ~20 tratamientos faciales reales (Radiesse/Nuit, Fraxface, Surco Nasogeniano, HArmonyCa, Armonización Facial, Marcación Mandibular, Long Lasting, Código de Barras, Sonrisa Gingival con Botox, Relleno de Ojeras, PRP Facial, Dermapen, Skinbooster, Mesoterapia Francesa, Rinomodelación sin Cirugía, Relleno y Perfilado de Labios, Ellanse, Mesopeel de Ojeras, Relleno de Mentón, Pómulos) y 6 corporales (Mesoterapia Corporal, Hiperhidrosis con Toxina Botulínica, Fosfatidilcolina, Peptonas, Carboxiterapia, Endopeel en Glúteos), ya cargados en `servicios.html`. Precios siguen "a confirmar".
- Ubicación: 1ro de Mayo 301, Concordia, Entre Ríos, Argentina.
- Instagram: @maruesteves.estetica.
- Identidad del logo (monograma "ME" en taupe, script delicado) usada como base de la paleta y tipografía.
- Seña del turno: transferencia bancaria a un alias por el 50% del precio, verificación manual (no hay cobro automatizado todavía).

## Notas para cuando se programe (no son parte de este diseño)

- **Mails transaccionales con Resend:** el cliente confirmó que el envío de mails (confirmación de turno, aviso de seña pendiente/confirmada, etc.) se va a implementar con [Resend](https://resend.com) cuando se programe el sistema real. No afecta el diseño de las pantallas — se deja anotado acá para que quien programe lo tenga en cuenta al definir los eventos que disparan cada mail.
- **Selección de profesional en el flujo de turnos:** confirmado con el cliente que la lista de profesionales de `turno-2-profesional.html` (hoy nombres de ejemplo + "Cualquier profesional disponible") se va a cargar dinámicamente desde los empleados dados de alta en el panel admin (`admin-empleados.html` / `admin-servicios.html`), filtrados por quién realiza el servicio elegido en el paso 1.

## Decisiones de diseño

- Dirección visual "Spa Boutique Minimalista": paleta cálida neutra, mucho espacio en blanco, tipografía editorial — elegido por ser coherente con el logo existente y el tono del Instagram del consultorio, en vez de un estilo más clínico-frío o de lujo oscuro (opciones descartadas con el cliente).
- 3 páginas de Figma (en vez de una por grupo de pantallas) por el límite del plan Starter.
- El cambio de categoría en `servicios.html` tiene una transición de fundido (fade + leve desplazamiento, ~160ms) en vez de un corte abrupto, a pedido del cliente.
