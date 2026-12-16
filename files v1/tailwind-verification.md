# Verificación de la versión de Tailwind

**Conclusión:** el prototipo funciona igual de bien con Tailwind v3.4 y v4. El código **no permite saber** con cuál se vio originalmente. Se adoptó **v4.3.5** (decisión D-P01, recomendada) y la única diferencia visual esperable está en las sombras `shadow-sm` (23 usos) y en un desenfoque (1 uso).

## 1. Evidencia estática (Etapa 0, análisis del archivo)

- 531 cadenas `className`, 325 tokens únicos. Sin `tailwind.config`, sin CDN, sin `@apply`, sin gradientes, sin `animate-*`.
- **Una sola utilidad exclusiva de v4:** `backdrop-blur-xs` (línea 2159, fondo del modal de detalle). En v3 la clase no existe y se ignora sin error.
- **Ninguna utilidad eliminada en v4** (`bg-opacity-*`, `flex-shrink-*`, `overflow-ellipsis`, etc.).
- 26 valores arbitrarios (`bg-[#101B2D]`, `min-h-[54px]`, `text-[9px]`, …), válidos en ambas versiones.
- Los 3 usos de `border` sin color en la misma cadena reciben su color desde `STATUS_CONFIG`/muestras de color (incluyen `border-*`): sin riesgo por el cambio de color de borde por defecto.

## 2. Evidencia de compilación y ejecución (Etapa 1, Tailwind 4.3.5)

Se generó el CSS con el prototipo original y se abrió en Chromium 1440×900.

| Clase (usos) | Resultado en v4 (medido) | Equivalente en v3 (de la documentación; v3 no se instaló) | Efecto |
|---|---|---|---|
| `backdrop-blur-xs` (1) | `blur(4px)`, comprobado con `getComputedStyle` al abrir el detalle de una orden | Clase inexistente: **sin desenfoque** | Diferencia visible si el original era v3 |
| `shadow-sm` (23) | `0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | Sombra algo más marcada en v4 |
| `rounded` (5) | `border-radius: .25rem` | `0.25rem` | Igual |
| `outline-none` (7) | `outline-style: none` | `outline: 2px solid transparent` | Igual a la vista (solo cambia en modo de alto contraste); todos tienen `focus:ring-2` con color explícito |
| `focus:ring-2` (7) | Anillo de 2 px, color explícito en las clases | Igual | Igual |

Resultado del barrido de ejecución: las 8 secciones, 4 modales y el alta de un vehículo funcionan, con **0 errores** de consola o de página. Capturas reconstruidas en `verification/` (ver `reference-captures.md`).

## 3. Cómo saber con qué versión lo viste (1 minuto)

En el entorno donde ves el prototipo original, abre **Operaciones → Abrir** en cualquier orden:

- Si el fondo detrás del modal se ve **desenfocado**, el entorno usa v4 (o equivalente).
- Si se ve **plano**, usaba v3.

Compara también la sombra de las tarjetas del Dashboard: más marcada = v4.

## 4. Opciones

| Opción | Cuándo | Cómo |
|---|---|---|
| **A. v4 tal cual** (actual) | El original era v4, o te parece bien la diferencia | Sin cambios |
| **B. v4 con sombra de v3** | El original era v3 y quieres la sombra más suave | En `src/index.css`: `@theme { --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05); }` y quitar el desenfoque |
| **C. v3.4** | Preferencia por compatibilidad exacta | Reemplazar dependencias y configuración; v3 queda en mantenimiento |

Recomendación: **A**, y pasar a **B** solo si la prueba del punto 3 indica que el original era v3.

## 5. Observaciones

- El CSS de producción pesa 38 KB porque Tailwind v4 escanea `legacy/` y genera sus clases. Se reduce al retirar `legacy/` (Etapa 6) o con `@source not "../legacy"` en `src/index.css`.
- Las clases que viven en datos (`STATUS_CONFIG`, color de empleados, muestras de color) deben seguir como cadenas literales completas; si se arman dinámicamente, Tailwind no las detecta.

## 6. Lo que no se verificó

- No se instaló Tailwind v3, así que los valores de v3 de la tabla vienen de su documentación, no de una medición.
- No se comparó píxel a píxel contra el entorno original (no tengo acceso a él).
