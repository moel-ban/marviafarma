# Arquitectura de datos

`prisma/schema.prisma` es la fuente de verdad PostgreSQL. Incluye usuarios y RBAC, catálogo, variantes, inventario, cesta, pedidos y snapshots, pagos, zonas y tarifas, blog, FAQs, media, settings, emails, contacto, descuentos y auditoría.

## Integridad

- Claves únicas para emails, slugs, SKU, códigos de pago y números/tokens de pedido.
- Índices para estado, fechas, relaciones de catálogo y búsquedas administrativas.
- Cascada para imágenes, variantes, items de cesta y contenido dependiente.
- `SetNull` para conservar snapshots cuando se elimina un producto, cliente o método.
- Checkout usa transacción para validar stock, decrementar inventario, crear snapshots, historial, transacción de pago y outbox.

## Desarrollo local

```bash
npm run db:start
npm run db:generate
npm run db:push
npm run db:seed
```

La demo usa PostgreSQL embebido en `127.0.0.1:54329`. En producción se debe proporcionar `DATABASE_URL` PostgreSQL administrado y ejecutar migraciones versionadas.
