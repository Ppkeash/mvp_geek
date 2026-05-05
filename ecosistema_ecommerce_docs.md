# Ecosistema de Automatización E-commerce — Documentación Técnica Completa
### Plantilla Maestra para Tiendas de Nicho en Instagram (Anime / Geek / Streetwear)
**Versión:** 1.0.0 | **Autor:** Esteban (Ppkeash) | **Fecha:** Mayo 2026

---

## 1. Visión General y Modelo de Negocio

Este sistema es una **plantilla SaaS modular** diseñada para ser vendida a tiendas de nicho (anime, geek, streetwear, etc.) que operan principalmente en Instagram y WhatsApp, y que aún no tienen infraestructura digital propia. El objetivo es convertir operaciones manuales y caóticas (DMs, listas de espera, respuestas repetitivas) en un ecosistema automatizado, escalable y rentable para el cliente.

### 1.1 Modelo de Paquetes Comerciales

| Tier | Nombre | Módulos Incluidos | Precio Sugerido (COP) |
|------|--------|-------------------|----------------------|
| **Básico** | Starter | Storefront + Checkout vía WhatsApp | $800.000 - $1.200.000 |
| **Pro** | Business | Starter + Panel CRM + Gestión de inventario | $2.000.000 - $3.500.000 |
| **Elite** | Full Ecosystem | Business + Agente IA + Bot WhatsApp/IG | $5.000.000 - $8.000.000 |

> **Modelo de ingresos alternativo:** Cobro mensual por mantenimiento/hosting ($150.000 - $350.000/mes por cliente) usando la arquitectura multi-tenant descrita en la sección 5.

---

## 2. Arquitectura del Sistema

### 2.1 Decisión Arquitectural: Serverless + Microservicio de IA

Se adopta una **arquitectura híbrida** compuesta por:

1. **Frontend Serverless (Vercel):** Next.js maneja el Storefront y el Panel CRM. Las funciones serverless de Vercel sirven las rutas de API para operaciones CRUD estándar.
2. **Microservicio de IA/Mensajería (Railway o Render):** Node.js dedicado con proceso de larga duración para mantener la conexión persistente de WhatsApp (WebSocket). Next.js Serverless **no** puede manejar esto por el límite de tiempo de ejecución (~10s en Vercel Free).
3. **BaaS (Supabase):** PostgreSQL como base de datos principal, Storage para imágenes de productos, y Auth para autenticación del administrador.

### 2.2 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE FINAL                        │
│         (Instagram → Link → Celular)                    │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS
          ┌────────────▼──────────────┐
          │    STOREFRONT (Vercel)    │
          │    Next.js + Haru UI      │
          │    Tailwind + GSAP        │
          └────────────┬──────────────┘
                       │ Supabase Client SDK
          ┌────────────▼──────────────┐
          │       SUPABASE            │
          │  PostgreSQL + Storage     │
          │  + Auth + Realtime        │
          └──────┬──────────┬─────────┘
                 │          │ REST API
    ┌────────────▼──┐  ┌────▼──────────────────┐
    │  PANEL CRM    │  │  MICROSERVICIO IA      │
    │  (Vercel)     │  │  Node.js (Railway)     │
    │  Next.js +    │  │  Baileys (WhatsApp)    │
    │  Shadcn UI    │  │  Gemini SDK            │
    └───────────────┘  │  Function Calling      │
                       └────────────────────────┘
```

### 2.3 Stack Tecnológico Justificado

| Capa | Tecnología | Justificación |
|------|-----------|---------------|
| Frontend Framework | Next.js 14+ (App Router) | SSR/SSG para SEO, React Server Components, integración nativa con Vercel |
| Estilos | Tailwind CSS v4 | Utility-first, purge automático, fácil personalización por cliente |
| Animaciones | **GSAP + `useGSAP()` hook** | Control total de timelines, ScrollTrigger para efectos de producto, rendimiento superior a Framer Motion en elementos complejos |
| Componentes CRM | Shadcn UI | Componentes accesibles y sin estilos impuestos, ideales para dashboards |
| Estado Global | Zustand | Ligero (<2KB), sin boilerplate, ideal para carrito persistente |
| Base de Datos | Supabase (PostgreSQL) | BaaS gratuito con Storage, Auth, Realtime y SDK para JS |
| ORM | Drizzle ORM | Ligero, type-safe, compatible con Supabase y edge functions |
| Microservicio | Node.js 20 LTS | Soporte nativo de ESM, compatible con Baileys y SDK de Gemini |
| WhatsApp (MVP) | Baileys | Librería Node.js que conecta vía QR, sin aprobación empresarial |
| WhatsApp (Producción) | Meta Cloud API | Oficial, estable, requiere verificación de empresa del cliente |
| IA | Google Gemini 1.5 Flash / Pro | Function Calling nativo, costo bajo, contexto largo (1M tokens) |
| Pasarela de Pagos | Wompi (Bancolombia) | API REST colombiana, PSE + tarjetas + Nequi, sin mínimo de facturación |
| Hosting Frontend | Vercel | CI/CD automático desde GitHub, edge network, capa gratuita generosa |
| Hosting Microservicio | Railway | Soporte de procesos persistentes, despliegue desde GitHub, $5/mes |

---

## 3. Requerimientos Funcionales (FR)

### Módulo 1: Storefront (Catálogo Público)

**FR-1.1 — Visualización del Catálogo**
- Mostrar productos en grid responsivo (2 columnas mobile, 3-4 desktop).
- Cada tarjeta de producto debe mostrar: imagen principal, nombre, serie/franquicia, precio y badge de stock ("Últimas unidades" si `stock <= 5`, "Agotado" si `stock = 0`).
- Infinite scroll o paginación con query params en la URL (para SEO).
- Transición animada con GSAP al cargar los productos (stagger de tarjetas).

**FR-1.2 — Filtrado y Búsqueda Avanzada**
- Filtro por **Franquicia/Serie:** cualquier IP de anime o cultura geek. Ejemplos de categorías predefinidas en la plantilla:
  - Shonen: Naruto, Dragon Ball, One Piece, Demon Slayer, Jujutsu Kaisen, My Hero Academia, Bleach, Attack on Titan.
  - Seinen/Shojo: Evangelion, Vinland Saga, Tokyo Ghoul, Sword Art Online.
  - Studio: Studio Ghibli, Trigger, Bones, MAPPA.
  - Universos: Marvel, DC, Star Wars, Harry Potter, Stranger Things, Cyberpunk.
  - Videojuegos: Zelda, Dark Souls, Pokémon, Final Fantasy.
  - Meme/Internet Culture: categoría libre configurable por el cliente.
- Filtro por **Tipo de Prenda:** Camiseta, Hoodie, Saco, Jogger, Gorra, Accesorios.
- Filtro por **Talla:** XS, S, M, L, XL, XXL (con indicador visual de disponibilidad real por talla).
- Filtro por **Rango de Precio:** slider de doble extremo.
- Búsqueda por texto libre (nombre del producto o franquicia).
- Los filtros activos deben reflejarse en la URL como query params (`?serie=naruto&talla=M`) para permitir compartir links filtrados.
- Al cambiar un filtro, la URL se actualiza sin recargar la página (router.push con scroll: false).

**FR-1.3 — Carrito de Compras**

*Versión MVP (Plantilla):*
- Carrito persistente en `localStorage` usando Zustand con el middleware `persist`.
- El estado del carrito debe sobrevivir al cerrar y reabrir el navegador.
- Operaciones: agregar, eliminar, cambiar cantidad, vaciar carrito.
- El carrito no requiere cuenta de usuario.

*Versión Producción (Documentación separada para escalar):*
> ⚠️ **Nota de Producción:** Para escalar a un modelo con cuentas de usuario, el carrito debe migrarse a la tabla `carts` y `cart_items` en Supabase, vinculado al `user_id` de Supabase Auth. La sincronización debe ocurrir al iniciar sesión: si hay ítems en `localStorage`, se hace `upsert` en la tabla remota y se limpia el estado local. Esto permite carritos persistentes entre dispositivos y análisis de carritos abandonados.

**FR-1.4 — Generador de Pedido vía WhatsApp**
- Al presionar "Confirmar Pedido", mostrar formulario mínimo: Nombre completo, Ciudad de envío, Nota adicional (opcional).
- Validación del formulario antes de continuar: nombre requerido (mínimo 3 caracteres), ciudad requerida.
- Compilar el carrito en un string formateado:
```
🛒 *Nuevo Pedido - [NOMBRE TIENDA]*
─────────────────────
👤 Cliente: [Nombre]
📍 Ciudad: [Ciudad]

🧾 Productos:
• 1x Camiseta Itadori Sukuna - Talla M → $45.000
• 1x Hoodie Totoro - Talla L → $80.000
─────────────────────
💰 Total: $125.000
📦 + Envío a coordinar

⚡ Vengo desde la web: [URL del Storefront]
```
- Aplicar `encodeURIComponent()` al string.
- Abrir `https://wa.me/57[NUMERO]?text=[STRING_ENCODED]` en nueva pestaña.
- Mostrar mensaje de confirmación en pantalla con instrucciones al usuario.

---

### Módulo 2: Panel CRM (Dashboard del Administrador)

**FR-2.1 — Autenticación**
- Login con email y contraseña usando Supabase Auth.
- Row Level Security (RLS) en todas las tablas: solo el administrador autenticado puede leer/escribir su data.
- Sesión persistente (Supabase maneja el refresh token automáticamente).
- Ruta `/admin` protegida con middleware de Next.js: si no hay sesión activa, redirigir a `/admin/login`.
- Botón de cierre de sesión con confirmación.

**FR-2.2 — CRUD de Productos con Validaciones**

*Crear/Editar Producto:*
- Campos requeridos con validación estricta:
  - `nombre`: string, mínimo 3 caracteres, máximo 100, no puede ser solo espacios. Sin caracteres especiales como `<>{}`.
  - `precio`: número entero positivo, mayor a $0, máximo $10.000.000 (para evitar errores de tipeo).
  - `franquicia`: selección de lista predefinida o campo libre si se activa opción "otro".
  - `tipo_prenda`: selección obligatoria.
  - `descripcion`: string, mínimo 10 caracteres, máximo 500.
  - `imagenes`: mínimo 1 imagen requerida, máximo 5. Formato aceptado: JPG, PNG, WEBP. Tamaño máximo por imagen: 5MB. Las imágenes se suben a Supabase Storage en el bucket `productos/[producto_id]/`.
  - `variantes_talla_stock`: objeto JSON con tallas y stock por talla. Validar que el stock total sea >= 0 y que al menos una talla tenga stock > 0 para que el producto sea visible.
  - `slug`: auto-generado desde el nombre (lowercase, guiones, sin tildes). Debe ser único en la base de datos.
  - `activo`: boolean. Un producto inactivo no aparece en el Storefront.

*Validaciones adicionales al editar:*
- Si se reduce el stock de una talla a 0 y hay pedidos en estado "Pendiente" con esa talla, mostrar alerta: "Hay [N] pedidos pendientes con esta talla."
- Si se desactiva un producto, advertir si tiene pedidos activos.

*Eliminar Producto:*
- Eliminación lógica (soft delete): campo `deleted_at` en lugar de borrar el registro.
- No permitir eliminación si existen pedidos activos referenciando ese producto.
- Confirmación con modal: "¿Estás seguro? Esta acción no se puede deshacer."

**FR-2.3 — Tablero Kanban de Pedidos**
- 4 columnas: `Nuevo` → `Pagado` → `En Preparación` → `Despachado`.
- Los pedidos llegan a la columna `Nuevo` cuando el cliente envía el mensaje de WhatsApp (si el Agente IA está activo) o manualmente si el dueño los registra.
- Drag & Drop entre columnas con actualización en tiempo real usando Supabase Realtime.
- Cada tarjeta de pedido muestra: nombre del cliente, ciudad, productos, total, y tiempo transcurrido desde su creación.
- Al mover a `Despachado`, solicitar número de guía opcional.
- Filtro de pedidos por rango de fechas y por estado.

**FR-2.4 — Dashboard de Métricas Dinámico y Asistido**

El dashboard no es una tabla estática. Está diseñado para ser visualmente dinámico y orientar la toma de decisiones del dueño.

*Métricas en tiempo real (Supabase Realtime):*
- Pedidos nuevos hoy (contador que se actualiza en vivo con un badge parpadeante si hay pedidos sin revisar).
- Total de ventas del día (suma de pedidos en estado `Pagado` o `Despachado` del día actual).

*Métricas históricas con gráficas interactivas (Recharts o Chart.js):*
- Gráfica de línea: evolución de pedidos por semana/mes (selector de período).
- Gráfica de barras: Top 5 franquicias más vendidas (para orientar qué colecciones comprar).
- Gráfica de dona: Distribución de pedidos por estado (Nuevo / Pagado / Despachado).

*Panel de Asistencia IA integrado en el dashboard:*
- Un widget lateral con un asistente de Gemini contextualizado en el negocio. El dueño puede preguntar cosas como:
  - "¿Qué productos tengo con stock menor a 5?"
  - "¿Cuáles son los pedidos de esta semana de Bogotá?"
  - "Ayúdame a redactar un mensaje para anunciar la nueva colección de Ghibli."
- El asistente tiene acceso de solo lectura a las métricas del dashboard para dar respuestas contextuales.

*Alertas automáticas proactivas:*
- 🔴 "Tienes 3 productos con stock 0 que siguen activos en el catálogo."
- 🟡 "El producto 'Camiseta Zoro' lleva 7 días sin venderse. ¿Deseas desactivarlo?"
- 🟢 "¡Récord! Hoy superaste tus ventas del lunes pasado."

---

### Módulo 3: Agente de IA (WhatsApp / Instagram DM)

**FR-3.1 — Recepción de Mensajes Entrantes**
- Escuchar mensajes entrantes de WhatsApp mediante Baileys (conexión QR para MVP) o Meta Cloud API Webhook (producción).
- Ignorar mensajes de grupos y solo procesar chats individuales.
- Implementar rate limiting: máximo 5 mensajes por usuario por minuto para evitar spam.

**FR-3.2 — Consulta de Inventario en Tiempo Real**
- Antes de responder cualquier consulta de producto, el agente debe ejecutar la función `consultar_inventario()` que hace un `SELECT` en Supabase.
- La IA nunca debe afirmar que un producto existe o está disponible sin consultar la base de datos primero.

**FR-3.3 — Clasificación de Intención (Intent Detection)**

El agente clasifica cada mensaje en uno de estos intents:

| Intent | Ejemplo de mensaje | Acción |
|--------|-------------------|--------|
| `saludar` | "Hola", "Buenas" | Responder saludo + menú de opciones |
| `consultar_producto` | "Tienen de Naruto?", "¿Qué tallas tienen?" | Function Calling → consultar_inventario() |
| `consultar_precio` | "¿Cuánto vale la de Goku?" | Buscar producto → devolver precio |
| `pedir_link` | "Quiero comprar", "Dame el link" | Devolver URL del Storefront con filtros |
| `consultar_envio` | "¿Mandan a Cali?" | Responder con política de envíos del cliente |
| `fuera_de_tema` | "¿Cuándo sale la temporada 2?" | Respuesta cortés + redirigir a productos |
| `escalar_a_humano` | Quejas, devoluciones, mensajes complejos | Silenciar bot + notificar al dueño |

**FR-3.4 — Function Calling con Gemini**

El agente expone las siguientes funciones a Gemini:

```javascript
const tools = [
  {
    name: "consultar_inventario",
    description: "Consulta productos disponibles en la tienda filtrando por franquicia, tipo de prenda y talla.",
    parameters: {
      type: "object",
      properties: {
        franquicia: { type: "string", description: "Nombre del anime o franquicia. Ej: Naruto, Ghibli" },
        tipo_prenda: { type: "string", enum: ["camiseta", "hoodie", "saco", "gorra", "todos"] },
        talla: { type: "string", enum: ["XS", "S", "M", "L", "XL", "XXL", "todas"] }
      },
      required: []
    }
  },
  {
    name: "obtener_link_producto",
    description: "Devuelve la URL directa del producto en el storefront para compartir al cliente.",
    parameters: {
      type: "object",
      properties: {
        producto_id: { type: "string" }
      },
      required: ["producto_id"]
    }
  },
  {
    name: "escalar_a_humano",
    description: "Silencia el bot y notifica al dueño que un cliente requiere atención humana.",
    parameters: {
      type: "object",
      properties: {
        razon: { type: "string" },
        resumen_conversacion: { type: "string" }
      },
      required: ["razon"]
    }
  }
]
```

**FR-3.5 — Traspaso a Humano**
- Si el intent es `escalar_a_humano` o si la confianza del modelo es baja, ejecutar `escalar_a_humano()`.
- Enviar resumen de la conversación al dueño vía WhatsApp o notificación push en el CRM.
- El bot permanece en silencio para ese chat por 2 horas o hasta que el dueño lo reactive manualmente desde el CRM.

---

## 4. Requerimientos No Funcionales (NFR)

| ID | Categoría | Requerimiento |
|----|-----------|--------------|
| NFR-1 | Rendimiento | LCP < 1.5s en el Storefront (Next.js SSG con `revalidate`). INP < 200ms en interacciones del CRM. |
| NFR-2 | Escalabilidad | El sistema debe soportar picos de tráfico (ej: historia a 120K seguidores) sin caídas. Vercel y Supabase escalan automáticamente. |
| NFR-3 | Multi-tenant | Todas las tablas deben tener columna `tenant_id UUID NOT NULL` con RLS basado en ese campo. Un solo cluster de Supabase puede servir a múltiples clientes de forma segura. |
| NFR-4 | Mobile-First | El Storefront debe ser 100% funcional en viewport de 375px. El CRM debe ser operable en tablets (768px+). |
| NFR-5 | SEO | Cada producto debe tener metadata dinámica (`og:title`, `og:image`, `og:description`) generada en el servidor con Next.js `generateMetadata()`. |
| NFR-6 | Accesibilidad | Contraste mínimo WCAG AA. Todos los botones con `aria-label`. Navegación por teclado funcional. |
| NFR-7 | Seguridad | Row Level Security (RLS) activo en todas las tablas de Supabase. Variables de entorno en `.env.local`, nunca en el cliente. Sanitización de inputs en servidor. Headers de seguridad en `next.config.js`. |
| NFR-8 | Animaciones | Respetar `prefers-reduced-motion`. Todas las animaciones GSAP deben tener un condicional que las desactive si el usuario lo prefiere. |
| NFR-9 | Mantenibilidad | Código separado en módulos (`/features/store`, `/features/crm`, `/features/ai-agent`). Variables de configuración del cliente (número de WhatsApp, nombre de tienda, colores) centralizadas en un archivo `tenant.config.ts`. |

---

## 5. Esquema de Base de Datos (Supabase / PostgreSQL)

### 5.1 Tabla: `tenants` (Para multi-tenant)
```sql
CREATE TABLE tenants (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre        VARCHAR(100) NOT NULL,
  slug          VARCHAR(50) UNIQUE NOT NULL,        -- usado en subdominios o rutas
  whatsapp      VARCHAR(15) NOT NULL,
  plan          VARCHAR(20) DEFAULT 'basico',       -- 'basico', 'pro', 'elite'
  activo        BOOLEAN DEFAULT TRUE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.2 Tabla: `productos`
```sql
CREATE TABLE productos (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id     UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  nombre        VARCHAR(100) NOT NULL,
  slug          VARCHAR(120) UNIQUE NOT NULL,
  descripcion   TEXT,
  precio        INTEGER NOT NULL CHECK (precio > 0),
  franquicia    VARCHAR(80),
  tipo_prenda   VARCHAR(40),
  imagenes      TEXT[] NOT NULL DEFAULT '{}',       -- URLs de Supabase Storage
  activo        BOOLEAN DEFAULT TRUE,
  deleted_at    TIMESTAMPTZ,                        -- soft delete
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.3 Tabla: `variantes` (Tallas y Stock)
```sql
CREATE TABLE variantes (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  producto_id   UUID NOT NULL REFERENCES productos(id) ON DELETE CASCADE,
  talla         VARCHAR(5) NOT NULL CHECK (talla IN ('XS','S','M','L','XL','XXL')),
  stock         INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  UNIQUE(producto_id, talla)
);
```

### 5.4 Tabla: `pedidos`
```sql
CREATE TABLE pedidos (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id     UUID NOT NULL REFERENCES tenants(id),
  nombre_cliente VARCHAR(100) NOT NULL,
  ciudad        VARCHAR(80) NOT NULL,
  nota          TEXT,
  total         INTEGER NOT NULL CHECK (total > 0),
  estado        VARCHAR(20) DEFAULT 'nuevo'
                CHECK (estado IN ('nuevo','pagado','en_preparacion','despachado','cancelado')),
  numero_guia   VARCHAR(60),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);
```

### 5.5 Tabla: `pedido_items`
```sql
CREATE TABLE pedido_items (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pedido_id     UUID NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  producto_id   UUID NOT NULL REFERENCES productos(id),
  variante_id   UUID NOT NULL REFERENCES variantes(id),
  cantidad      INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario INTEGER NOT NULL CHECK (precio_unitario > 0)
);
```

### 5.6 Row Level Security (RLS)
```sql
-- Solo el administrador autenticado del tenant puede ver/modificar sus datos
ALTER TABLE productos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "tenant_isolation" ON productos
  USING (tenant_id = (
    SELECT tenant_id FROM admins WHERE user_id = auth.uid()
  ));
-- Aplicar política equivalente a: variantes, pedidos, pedido_items
```

---

## 6. Flujos Completos

### 6.1 Flujo de Compra (Storefront → WhatsApp)
```
1. Usuario entra al Storefront desde link de historia/bio de Instagram.
2. Navega y filtra productos (FR-1.2).
3. Selecciona talla → "Agregar al carrito" (Zustand guarda en localStorage).
4. Abre carrito → revisa ítems.
5. Presiona "Pedir por WhatsApp".
6. Completa formulario (nombre, ciudad) con validación.
7. Frontend genera string de pedido formateado (FR-1.4).
8. Se abre WhatsApp con el mensaje pre-llenado.
9. Usuario envía el mensaje.
10. [Si Agente IA activo] Bot detecta el patrón del mensaje,
    cambia el intent a "pedido_entrante",
    crea registro en tabla `pedidos` con estado "nuevo",
    responde: "¡Recibido! 🎉 Tu pedido está en proceso..."
11. Pedido aparece en el Kanban del CRM (columna "Nuevo").
```

### 6.2 Flujo del Agente IA (Intent → Function Calling → Respuesta)
```
1. Cliente: "Buenas! Tienen algo de Evangelion en M?"
2. Baileys recibe el mensaje → lo envía al Microservicio Node.js.
3. El microservicio construye el prompt con:
   - System prompt del negocio (nombre, tono, política de envíos).
   - Historial de los últimos 10 mensajes del chat.
   - Lista de herramientas disponibles (tools de FR-3.4).
4. Gemini analiza → decide llamar consultar_inventario({franquicia: "Evangelion", talla: "M"}).
5. El microservicio ejecuta la función → query a Supabase.
6. Supabase devuelve: [{ nombre: "Camiseta Rei Ayanami", precio: 49000, stock: 3 }].
7. El resultado se devuelve a Gemini como respuesta de la función.
8. Gemini redacta: "¡Sí! Tenemos la *Camiseta Rei Ayanami* en M por $49.000 (últimas 3 unidades 🔥).
   Mírala aquí: [link]. ¿La agrego a tu pedido?"
9. Microservicio envía el mensaje vía Baileys.
10. Se guarda el historial en memoria (Map<chatId, mensajes[]>).
```

---

## 7. Sistema de Animaciones (GSAP + Next.js)

GSAP es 100% compatible con Next.js App Router usando el hook oficial `useGSAP()`.

### 7.1 Setup Inicial
```bash
npm install gsap
```

```tsx
// Patrón base para cualquier componente animado
"use client" // OBLIGATORIO: GSAP necesita acceso al DOM

import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

export function ProductGrid({ productos }) {
  const containerRef = useRef(null)

  useGSAP(() => {
    // Respetar prefers-reduced-motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    gsap.from(".product-card", {
      opacity: 0,
      y: 40,
      duration: 0.5,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%"
      }
    })
  }, { scope: containerRef })

  return <div ref={containerRef}> ... </div>
}
```

### 7.2 Animaciones Planificadas por Módulo

| Módulo | Animación | GSAP API |
|--------|-----------|----------|
| Storefront — Hero | Texto que aparece letra a letra + imagen de producto flotando | `SplitText` + `gsap.to()` con `y: -15` en loop |
| Storefront — Grid | Tarjetas de producto aparecen en stagger al hacer scroll | `ScrollTrigger` + `stagger` |
| Storefront — Carrito | Panel lateral desliza desde la derecha | `gsap.fromTo()` con `xPercent: 100` |
| Storefront — Filtros | Dropdown aparece con clip-path | `clipPath: "inset(0 0 100% 0)"` → `inset(0)` |
| CRM — Dashboard | Números de métricas cuentan desde 0 al cargar | `gsap.to(counter, { innerText: valor, snap: 1 })` |
| CRM — Kanban | Tarjeta se "pega" fluidamente al soltar en columna | GSAP Flip Plugin |

---

## 8. Estructura de Carpetas del Proyecto

```
tienda-ecosistema/
├── apps/
│   ├── storefront/              # Next.js — Tienda pública
│   │   ├── app/
│   │   │   ├── (catalog)/
│   │   │   │   ├── page.tsx     # Catálogo principal
│   │   │   │   └── [slug]/      # Página de producto
│   │   │   ├── checkout/
│   │   │   └── layout.tsx
│   │   ├── components/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── FilterSidebar.tsx
│   │   │   ├── Cart.tsx
│   │   │   └── WhatsAppCheckout.tsx
│   │   └── tenant.config.ts     # Config del cliente (colores, número, nombre)
│   │
│   └── admin/                   # Next.js — Panel CRM
│       ├── app/
│       │   ├── (dashboard)/
│       │   │   ├── page.tsx     # Dashboard de métricas
│       │   │   ├── productos/   # CRUD productos
│       │   │   └── pedidos/     # Kanban
│       │   └── login/
│       └── middleware.ts        # Protección de rutas
│
├── packages/
│   ├── db/                      # Drizzle ORM + Schema compartido
│   │   ├── schema.ts
│   │   └── migrations/
│   └── ui/                      # Componentes compartidos (Shadcn base)
│
└── services/
    └── ai-agent/                # Node.js — Microservicio WhatsApp + IA
        ├── index.ts             # Entry point
        ├── whatsapp/
        │   ├── baileys.ts       # Conexión WhatsApp QR
        │   └── handlers.ts      # Manejo de mensajes entrantes
        ├── ai/
        │   ├── gemini.ts        # SDK de Gemini + Function Calling
        │   ├── intents.ts       # Clasificación de intents
        │   └── tools.ts         # Definición de funciones para Gemini
        └── db/
            └── supabase.ts      # Cliente Supabase para el microservicio
```

---

## 9. Variables de Entorno

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=       # Solo en servidor / microservicio

# IA
GEMINI_API_KEY=

# Tenant (Configurable por cliente)
NEXT_PUBLIC_TENANT_ID=
NEXT_PUBLIC_TIENDA_NOMBRE=
NEXT_PUBLIC_WHATSAPP_NUMERO=
NEXT_PUBLIC_STOREFRONT_URL=

# Wompi (Opcional — Plan Elite)
WOMPI_PUBLIC_KEY=
WOMPI_PRIVATE_KEY=
```

---

## 10. Roadmap de Implementación

| Fase | Duración Estimada | Entregable |
|------|-------------------|------------|
| **Fase 0** — Diseño | 1-2 días | Adaptar Haru al tema anime/dark, cargar productos demo, configurar Tailwind con paleta del cliente |
| **Fase 1** — Storefront MVP | 3-5 días | Catálogo con filtros + carrito Zustand + generador de pedido WhatsApp |
| **Fase 2** — CRM Base | 5-7 días | Auth Supabase + CRUD Productos + Kanban de pedidos |
| **Fase 3** — Dashboard Dinámico | 2-3 días | Métricas con Recharts + alertas automáticas + widget IA |
| **Fase 4** — Agente IA | 5-7 días | Microservicio Node.js + Baileys + Gemini Function Calling |
| **Fase 5** — Multi-tenant | 3-4 días | Migrar a arquitectura multi-tenant + `tenant.config.ts` |
| **Fase 6** — Demo Video | 1 día | Grabar video de 60s para venta: "antes vs después" |

**Total estimado para MVP vendible (Fase 0-2):** ~2 semanas trabajando algunas horas al día.

---

*Documento generado por Ppkeash — Ecosistema E-commerce v1.0.0*
