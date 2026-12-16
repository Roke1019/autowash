# Capturas de referencia

**Objetivo:** tener la línea base visual del prototipo original para comparar cada vista migrada (criterio de terminado de las Etapas 4 y 5).

## Estado

- **Línea base oficial: pendiente.** Debe tomarse en el entorno donde ves el prototipo original, para que refleje lo que aprobaste.
- **Capturas reconstruidas (no oficiales):** en `verification/` hay dos capturas hechas en la Etapa 1 con Chromium 1440×900 y Tailwind 4.3.5: `legacy-dashboard-tailwind-v4.png` y `legacy-detalle-orden-tailwind-v4.png`. Sirven para confirmar que el prototipo renderiza en el proyecto nuevo, **no** como referencia visual.

## Protocolo

1. Ventana de 1440×900, zoom 100 %, pantalla con escala 1.
2. Recargar la página antes de cada serie (el estado vive en memoria).
3. Rol **Administrador**, salvo donde se indica.
4. Los viewports se cambian con el selector de la barra superior (**T** Tablet 10″, **E** Escritorio, **M** Móvil).
5. Nombre de archivo: `NN-seccion-estado-viewport-rol.png` (por ejemplo `10-detalle-en-espera-T-admin.png`), en `docs/reference/`.
6. Las horas de registros nuevos cambian; las de las semillas no.

## Lista de capturas

| NN | Pantalla y estado | Viewports |
|---|---|---|
| 01 | Dashboard | T, E, M |
| 02 | Recepción vacía | T, E, M |
| 03 | Recepción con error de validación | T |
| 04 | Recepción con 2 servicios, color y fotos | T |
| 05 | Operaciones, filtro Activos (kanban) | T, E |
| 06 | Operaciones, filtro Activos (lista) | M |
| 07 | Operaciones, filtros Terminado y Entregados | T |
| 08 | Operaciones, búsqueda sin resultados (`zzz`) | T |
| 09 | Detalle: orden En espera sin asignar | T |
| 10 | Detalle: orden En proceso con 2 empleados | T |
| 11 | Detalle: orden Entregada | T |
| 12 | Detalle: selector de servicio adicional abierto | T |
| 13 | Empleados (admin y operador) | T, M |
| 14 | Servicios (admin y operador) | T, M |
| 15 | Modal "Editar Tarifa de Servicio" | T |
| 16 | Modal "Agregar Nuevo Empleado" | T |
| 17 | Caja abierta sin selección | T, E, M |
| 18 | Caja: AW-104 en efectivo con recibido $500 (cambio) | T |
| 19 | Caja: AW-104 en transferencia | T |
| 20 | Caja: AW-104 en pago mixto | T |
| 21 | Modal de cierre (diferencia 0, sobrante y faltante) | T |
| 22 | Caja cerrada con "Resumen de Último Corte" | T |
| 23 | Reportes | T, E, M |
| 24 | Configuración | T |
| 25 | Menú lateral móvil abierto | M |
| 26 | Toasts: éxito, error (entrega bloqueada) e info (cambio de rol) | T |

Total: unas 45 imágenes.

## Cotejo

En la Etapa 4 y 5 cada vista migrada se compara contra su captura en los mismos viewports y rol. Se acepta una diferencia solo si corresponde a un cambio aprobado (V1–V7) o a la decisión de Tailwind (`tailwind-verification.md`).
