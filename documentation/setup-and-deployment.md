# Setup y despliegue

## Local

1. Copia `.env.example` a `.env` y define `DATABASE_URL` y `AUTH_SECRET`.
2. Ejecuta `npm install`.
3. Ejecuta `npm run setup` para iniciar PostgreSQL embebido, generar Prisma, aplicar el esquema y sembrar datos.
4. Ejecuta `npm run dev`.

Define `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` only in your local environment or hosting provider. Never commit production credentials.

## Producción

Usa PostgreSQL administrado, un secreto Auth.js aleatorio, almacenamiento S3/Cloudinary y Hostinger SMTP. Configura `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD` y `EMAIL_FROM` en el proveedor de hosting. Los pedidos se guardan primero; después el email se entrega por SMTP y el resultado queda registrado en `EmailOutbox`.

Ejecuta `npm run build` y `npm run start`. Configura HTTPS, backups, límites de subida, observabilidad y rotación de credenciales.
