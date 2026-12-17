# Propuestas web – Moto Partes Montería

Dos propuestas de página web para **Moto Partes Montería** (Carrera 3 # 40-15, Centro, Montería), preparadas por **KuantisDev**.

| Propuesta | Carpeta | Estilo |
| --- | --- | --- |
| A · Turbo | `turbo/` | Recto, alto contraste, inventario en panel lateral y vista rápida centrada |
| B · Ruta | `ruta/` | Redondeado, consulta rápida en la portada, resultados en hoja inferior |

## Qué incluyen las dos
- Animación al hacer scroll (CSS scroll-driven; se ve en Chrome y Edge, en Safari y Firefox la página se ve completa sin animación).
- Modo claro u oscuro automático según el teléfono (`prefers-color-scheme`). Para forzar uno: `?tema=claro` o `?tema=oscuro`.
- Menú de consulta de inventario: marca → modelo → búsqueda → categoría.
- Vista rápida de cada repuesto.
- Pedido por WhatsApp con el detalle, las cantidades y el total.
- Respeta "reducir movimiento" del sistema.

## Inventario
**Simulado**: 7 marcas, 3 modelos por marca y 8 repuestos por modelo, con precios y existencias de ejemplo. Está en `assets/inventario.js` (`MARCAS`, `PARTES`).

## Configuración pendiente
En `assets/inventario.js` cambia `WHATSAPP = '57XXXXXXXXXX'` por el número real (solo dígitos, con 57).

## Publicar en GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. El repositorio debe ser público (o tener plan de pago).

## Casos de prueba recomendados
1. Abrir en un celular con modo oscuro y luego claro: los colores cambian solos.
2. Bajar con el scroll: progreso, franja de marcas y tarjetas animadas (Chrome/Edge).
3. Elegir marca y modelo: solo aparecen repuestos de esa moto.
4. Buscar "cadena": aparece el kit de arrastre.
5. Abrir vista rápida, agregar al pedido, cerrar con la X o con Esc.
6. Agregar 2 repuestos y tocar "Enviar por WhatsApp": el mensaje trae cantidades, subtotales y total.
7. Repuesto agotado: no tiene botón +, muestra "Agotado · por encargo".

## Historial
- 2026-12-17 · Versión inicial: propuestas A (Turbo) y B (Ruta), página de inicio e inventario simulado.
