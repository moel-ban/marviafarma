# Notas de envío

La referencia contiene afirmaciones distintas: la portada habla de umbral/peso, ayuda menciona peso y destino y el checkout público muestra envío gratuito. La demo no oculta esa inconsistencia: mantiene zonas y métodos editables.

Seed actual:

- Península: gratis, 24–48 h laborables.
- Baleares: 5,95 €, gratis desde 60 €, 48–72 h.
- Canarias, Ceuta y Melilla: 12,95 €, gratis desde 90 €, 3–5 días.

La dirección enviada al checkout se resuelve contra `ShippingZone`, `ShippingMethod` y sus umbrales. El panel `/admin/ajustes?tab=envios` permite modificar nombre, precio, umbral, plazo y activación.
