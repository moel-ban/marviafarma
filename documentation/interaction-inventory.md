# Inventario de interacciones

## Storefront

- Logo, navegación, categorías y menú móvil enlazan a rutas reales.
- Búsqueda global y de página usa parámetros `q`.
- Filtros de catálogo actualizan `categoria`, `precio`, `orden` y `disponible`.
- Selector de presentación actualiza precio, SKU, stock y límite de cantidad.
- Añadir a selección ejecuta una Server Action y persiste en PostgreSQL mediante cookie httpOnly.
- Cantidad, eliminación, vaciado y cupón recalculan en servidor.
- Checkout valida campos, calcula zona de envío y crea pedido transaccional.
- Pago inicial: contra reembolso; no se almacenan tarjetas.
- Consulta de pedido valida número y email.
- FAQs y menú móvil son controles accesibles.
- Newsletter y contacto validan y guardan datos; generan entradas de email outbox.
- Banner de cookies persiste la preferencia local.

## Administración

- Auth.js con credenciales, roles y permisos.
- Dashboard con métricas y pedidos recientes.
- CRUD de productos, variantes, categorías y artículos.
- Cambios de estado de pedidos generan historial, auditoría y email outbox.
- Ajustes de tienda, SEO, envío, pago y plantillas modifican datos usados por la tienda.
- Gestión de clientes, mensajes, suscriptores, usuarios y auditoría.
- Todas las acciones sensibles validan sesión y permiso en servidor.

## Estados

Se implementan estados vacío, validación, error, cargando, sin resultados, stock agotado, producto regulado y pedido cancelado. Los mensajes se muestran junto al control que los origina.
