# Hallazgos de la revisión completa del prototipo

**Fuente:** `autowash_manager_saas_prototype.tsx`, revisado completo en la Etapa 0 (todas las vistas, modales y manejadores de `App`).
**Método:** lectura directa del código y búsquedas de patrones. **No se ejecutó la aplicación**: nada de lo que sigue es resultado de ver la pantalla renderizada.
**Severidad:** Crítica (dinero o integridad de datos), Alta (regla de negocio rota), Media (comportamiento incorrecto o riesgo), Baja (calidad o mantenimiento).

## 1. Tabla de hallazgos

| ID | Sev. | Dónde (líneas) | Hallazgo | Se resuelve en |
|---|---|---|---|---|
| H-02 | Crítica | 567–591, 594–641 | **Doble cobro.** Agregar un servicio a una orden pagada la regresa a "Pendiente" sin tocar `paidAmount`; el cobro siguiente registra el total completo (`amount: total`). Orden de $440 + servicio de $100 → ingresos $980 por una orden de $540. El manejador tampoco valida el estado: la restricción a "no Entregado" existe solo en la interfaz (2268). | `business-rules.md` §4 y §5 |
| H-08 | Crítica | 400–405, 446–449, 1060–1068, 1141–1154 | **Caja sin turnos.** Los totales suman todos los pagos. Cerrar y reabrir con otro fondo vuelve a contar el efectivo anterior. Reabrir borra el resumen del último corte. Fondo negativo permitido. | §6 |
| H-11 | Alta | 424–428, 2256, 2931, 3133 | **Precios retroactivos.** El total de una orden se calcula con el precio vigente del catálogo, no con el del momento de venta. Cambiar un precio altera órdenes pendientes y también las ya pagadas o entregadas. Reportes calcula ingresos por servicio como `cantidad × precio actual`. | §3 |
| H-05 | Alta | 496–532 | **Sin máquina de estados.** `handleAdvanceStatus` acepta cualquier estado destino. La interfaz solo envía el siguiente, pero el manejador no lo exige. La regla "no entregar sin pago" (500–510) vive solo en el cliente. | §7 |
| H-15 | Alta | 644–670, 1014–1018, 1060–1075 | **Permisos solo de interfaz e inconsistentes.** Se valida el rol al editar o desactivar servicios (1030, 1039) y al pedir el cierre de caja (1070), pero no al guardar servicios, agregar empleados, cambiar disponibilidad, abrir caja ni cobrar. El rol es un `useState` que cambia con un botón. | §9 |
| H-04 | Alta | 535–564, 2305–2341 | **Empleado no disponible asignable.** Marcos Silva ("En descanso") aparece en la lista de asignación y se puede asignar. Ni el manejador ni la interfaz lo impiden. | §8 |
| H-03 | Alta | 1486, 1508–1509, 1531, 991 | **Servicio inactivo enviado en la orden.** `selectedServiceIds` inicia con `['srv-2']`. Si se desactiva, no se muestra en Recepción y no suma al total mostrado, pero viaja en la orden. | §8 |
| H-06 | Alta | 2684–2696, 2719–2727, 3011–3051 | **Pago mixto incompleto.** No hay campo de referencia (queda `MIXTO-SPEI`) ni cálculo de cambio; la validación usa tolerancia de `0.01` con decimales flotantes. | §5 |
| H-07 | Media | 446–449, 3086 | **"Hoy" no filtra por día.** Estadísticas y tabla de pagos suman todos los pagos del arreglo, sin día ni turno. | §6, §10 |
| H-16 | Media | 3118–3126, 3160–3168, 3198 | **Reportes con cifras inventadas.** Semana (`19080 +`), mes (`78450 +`), "+12.4%", "Meta mensual: $90,000", barras Lun–Sáb fijas, `Math.max(ingresos, 560)`, "Promedio 15 autos/día". "Más vendidos" cuenta órdenes aunque no estén cobradas. | §10 |
| H-19 | Media | 3562–3565 | **Arqueo precargado.** "Efectivo contado" arranca con el valor esperado: confirmar sin contar da diferencia $0. | V2 |
| H-18 | Media | 2684–2696, 3563–3565, 2793, 2978, 3019, 3031, 3444, 3604 | **Dinero en decimales flotantes**, comparaciones `=== 0` y `< 0.01`. Los 6 campos de monto son `type="number"` sin `min`, `step` ni `inputMode`. `Number(x) \|\| 0` convierte entradas inválidas en 0 sin avisar. | §1 |
| H-10 | Media | 3411 | **Precio inválido se guarda como $0** sin aviso (`Math.max(0, Number(price) \|\| 0)`). | §3 |
| H-01 | Media | 1182–1197 | **"Actividad Reciente" no es reciente.** Aplana el historial de todas las órdenes y toma `slice(-6)`; con las órdenes ordenadas de más nueva a más vieja, muestra eventos de las órdenes **más antiguas**. Las horas son texto, no se pueden ordenar. | §11 |
| H-26 | Media | 111–138, 2509 | `completedToday` es un número fijo que nunca cambia; no corresponde a órdenes existentes. | V6, §8 |
| H-20 | Media | 469–472, 605, 659 | **Folio e ids frágiles.** Folio = `101 + orders.length`; ids con `Date.now()`. Inseguro con varios dispositivos, borrados o doble clic. | §12 |
| H-12 | Baja | 164, 189, 485, 520, 553, 584, 614, 632 | **Actor del historial inconsistente:** "Admin", "Recepción", "Administrador", "Operador", "Operador Recepción" y nombres de empleados. | §11 |
| H-09 | Baja | 651–656 | **Iniciales con doble espacio:** `"Juan  Pérez"` produce "JUNDEFINED" (`parts[1][0]` de una cadena vacía). | §8 |
| H-13 | Baja | 3320–3343, 1091 | **Configuración sin efecto.** Nombre comercial y prefijo de folios son campos no controlados (`defaultValue`), sin guardar. `SettingsView` recibe `registerState` y no lo declara. | §12 |
| H-17 | Baja | 903, 933–935 | **Textos fijos:** "Sucursal Matriz León", "Turno Matutino", "Dueño / Admin", "Recepción / Patio". | Configuración y sesión |
| H-14 | Baja | 2159 | `backdrop-blur-xs` solo existe en Tailwind v4; en v3 se ignora sin error. | `tailwind-verification.md` |
| H-21 | Baja | todo el archivo | **Accesibilidad:** 0 `aria-*`, 0 `role=`, 0 manejo de teclado ni Escape, 0 `tabIndex`. Solo 5 usos de `disabled`: los botones "bloqueados" por rol parecen deshabilitados (clases) pero siguen siendo clicables. Los modales no cierran con Escape ni con clic en el fondo. | Etapa 6 |
| H-24 | Baja | 416–421 | `setTimeout` del toast sin limpieza ni cancelación del anterior. | Etapa 4 |
| H-23 | Baja | 54–99, import | Campo `icon` de los 6 servicios sin uso. **7 íconos importados sin uso:** `ClipboardList`, `Phone`, `FileText`, `Wrench`, `Trash2`, `ShieldAlert`, `Award`. | Etapa 1 |
| H-25 | Baja | 2661 | Mezcla `React.useEffect` con imports nombrados (`useState`, `useMemo`). | Etapa 1 |

## 2. Observaciones de comportamiento (no son errores; se conservan por paridad)

- **Cobro antes de terminar.** Caja lista **cualquier** orden con pago pendiente, incluso En espera o En proceso (2655).
- **Entrega.** Una orden Terminada sin pago muestra "Entregar Vehículo" en las tarjetas del tablero; el Dashboard muestra "Cobrar". Ambas llegan a Caja (la primera tras un toast de bloqueo).
- **Asignación automática.** Asignar el primer empleado a una orden En espera la pasa a En proceso (547).
- **Duplicados.** No se puede agregar dos veces el mismo servicio a una orden (574).
- **Servicios inactivos.** Siguen apareciendo en el catálogo y en las órdenes que ya los incluían.
- **Estado de pago.** Solo existen "Pagado" y "Pendiente"; no hay "Parcial".

## 3. Correcciones a mi diagnóstico y plan anteriores

1. **V5 estaba mal formulada.** Escribí que "agregar servicio queda deshabilitado en órdenes entregadas". El prototipo ya lo oculta en Entregadas (2268). El defecto real es la falta de validación en el manejador (H-02, H-05) y que se pueda agregar a una orden pagada sin ningún aviso. Propongo reescribir V5 como aviso de saldo (ver `parity-checklist.md`).
2. **"Quitar la barra de prototipo" era impreciso.** La barra y el selector de viewport son útiles para tus presentaciones. Quedan detrás de `VITE_DEMO_MODE` (V7), no se eliminan.
3. **Íconos sin uso:** dije que no había verificado cuáles sobraban. Son 7 (H-23).
4. **Versión de TypeScript.** Mi lista de dependencias no tenía en cuenta que la última publicada (7.0.2) es incompatible con `typescript-eslint` (ver `decisions/decision-log.md`, D-P02).

## 4. Qué no pude verificar

- **Cómo se ve el prototipo.** No pude renderizarlo: no hay forma de hacerlo sin instalar React, Tailwind y los íconos, y la Etapa 0 lo prohíbe. Por eso no hay capturas (ver `reference-captures.md`).
- **Con qué versión de Tailwind lo viste.** El código no lo determina (ver `tailwind-verification.md`).
- **Comportamiento en dispositivos reales.** Nada de tablet, teclado en pantalla ni orientación.
