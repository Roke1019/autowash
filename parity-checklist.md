# Inventario de funcionalidades y lista de paridad

**Fuente:** `autowash_manager_saas_prototype.tsx` (3,640 líneas, 143,905 bytes). Revisión completa de todas las vistas y modales en la Etapa 0.
**Uso:** cada fila se marca `[x]` cuando la vista migrada se comporta igual que el prototipo (o igual salvo el cambio indicado) y no tiene diferencias visuales no aprobadas.

**Columna "Cambio":**
- `—` sin cambio: se migra tal cual.
- `V1`–`V7` cambios visibles aprobados (ver al final).
- `R:` corrección de regla de negocio (ver `business-rules.md`).
- `X#` cambio visible **propuesto, aún no aprobado** (ver al final).
- `H-##` hallazgo asociado (ver `prototype-findings.md`).

---

## 1. Estructura general (App)

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| SH-01 | Marcos de viewport: móvil `max-w-[430px] h-[820px] rounded-[28px]`; tablet `max-w-[1180px] h-[780px] rounded-[24px]`; escritorio `w-full min-h-screen`. Borde de 6 px | 685–690 | V7 (solo en modo demo) | [ ] |
| SH-02 | Barra de prototipo: chip "PROTOTIPO INTERACTIVO", texto "Flujo en tiempo real • Autolavado 100% Manual", selector de viewport (Tablet 10", Escritorio, Móvil; oculto bajo `md`), selector de rol (Administrador / Operador) con toasts informativos | 695–772 | V7 | [ ] |
| SH-03 | Sidebar navy `#101B2D`, `w-60`: logo "AutoWash / Manager Pro", 8 ítems con ícono, insignia "Rápido" en Recepción, contador en Operaciones (no entregadas) y en Caja (pendientes de pago) | 673–682, 814–856 | — | [ ] |
| SH-04 | Pie del sidebar: "Estado de Caja" (Abierta/Cerrada) y "Efectivo en gaveta" | 860–884 | R: fórmula de efectivo esperado | [ ] |
| SH-05 | Menú móvil: botón de menú en el header abre un drawer `w-64` con botón X; se cierra al elegir sección | 780–811, 892–896 | — | [ ] |
| SH-06 | Header `h-16`: título de la sección; subtítulo fijo "Sucursal Matriz León • Operación Manual en Tiempo Real"; botón "Nuevo Vehículo" (oculto en Recepción; sin texto en móvil); chip de usuario AD/OP ("Dueño / Admin", "Recepción / Patio") y "Turno Matutino" fijo | 890–936 | H-17 (textos fijos a configuración) | [ ] |
| SH-07 | Toast `success` / `info` / `error` con ícono, autocierre a los 4 s y cierre manual con X | 415–421, 941–965 | — | [ ] |
| SH-08 | Ruteo por pestaña activa (`activeTab`); al cambiar de pestaña se pierde el estado local de formularios | 969–1092 | — | [ ] |
| SH-09 | Valores iniciales: pestaña `dashboard`, rol `admin`, viewport `tablet` | 389–391 | — | [ ] |

## 2. Dashboard

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| DB-01 | 6 KPI: Registrados Hoy; En Espera (borde ámbar si >0); En Proceso; En Revisión; "Terminados / Entreg." (`x / y`); Ingresos del Día (con "Caja Abierta/Cerrada"). Grid 2 col móvil; 2/3/6 col si no | 1202–1252 | R: "Ingresos del Día" = cobrado neto del día | [ ] |
| DB-02 | "Operaciones Activas en Patio": todas las órdenes no entregadas. Folio, marca/modelo, color (placa), badge de estado, hora, servicios unidos con " + ", total, empleados (chips) o "Sin lavador asignado" | 1261–1352 | R: total con precios históricos | [ ] |
| DB-03 | Acciones por fila: "Detalle"; "Cobrar $X" si está Terminado y sin pagar; si no, botón de siguiente estado | 1355–1380 | R: saldo | [ ] |
| DB-04 | Estado vacío "No hay vehículos activos en este momento." | 1280–1283 | — | [ ] |
| DB-05 | Enlace "Ver tablero completo" → Operaciones | 1271–1276 | — | [ ] |
| DB-06 | "Control de Caja": chip Abierta/Cerrada, Efectivo Esperado, Transferencias, botón "Ir a Caja y Cobros" | 1391–1424 | R: fórmula; transferencias aparte | [ ] |
| DB-07 | "Actividad Reciente": feed de los últimos 6 eventos | 1427–1447 | H-01 (orden incorrecto) | [ ] |
| DB-08 | `KpiCard` reutilizable (usado también en Reportes) | 1454–1471 | — | [ ] |

## 3. Recepción

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| RC-01 | Formulario `<form onSubmit>`; layout 1 col móvil / 12 col (8+4) | 1537–1543 | — | [ ] |
| RC-02 | Paso 1 "Servicios Solicitados": tarjetas táctiles (toggle), chip "N seleccionados", duración y precio; solo servicios activos | 1553–1608 | R: servicio inactivo no se envía (H-03) | [ ] |
| RC-03 | Paso 2: pills de Tipo de Vehículo (6) | 1615–1635 | — | [ ] |
| RC-04 | "Marca Rápida" (8 marcas) rellena Marca | 1638–1658 | — | [ ] |
| RC-05 | Inputs Marca\*, Modelo\*, Placas (opcional, mayúsculas, mono) | 1660–1697 | — | [ ] |
| RC-06 | Selector de color (6 muestras): guarda nombre y hex; "Color del Vehículo: X" | 1700–1727 | — | [ ] |
| RC-07 | Paso 3: Nombre del cliente (opcional → "Cliente Mostrador"), Teléfono/WhatsApp (opcional, sin validar) | 1736–1760 | — | [ ] |
| RC-08 | Observaciones (vacío → "Sin observaciones especiales.") | 1763–1774 | — | [ ] |
| RC-09 | Fotos: "Tomar / Adjuntar Foto" agrega etiquetas simuladas rotativas con hora; chips con X para quitar; inicia con "Frente y cofre sin detalles" | 1487, 1496–1506, 1777–1808 | — (la foto real llega en etapa posterior) | [ ] |
| RC-10 | Resumen sticky: vista previa del vehículo, servicios (scroll `max-h-48`), "Total Estimado" + "Pago al finalizar" | 1813–1877 | — | [ ] |
| RC-11 | CTA "Registrar Vehículo" | 1880–1885 | — | [ ] |
| RC-12 | Validaciones y mensajes: marca y modelo; al menos un servicio | 1513–1520 | — | [ ] |
| RC-13 | Tras registrar: toast "Orden AW-N registrada correctamente. Vehículo en espera." y navegación a Operaciones; la orden inicia En espera / Pendiente, con historial "Vehículo recibido en patio y registrado en sistema." | 468–493 | R: folio atómico | [ ] |

## 4. Operaciones

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| OP-01 | Filtros por estado: Activos, En espera, En proceso, En revisión, Terminado, Entregados | 1927–1941 | — | [ ] |
| OP-02 | Búsqueda por folio, marca, modelo y placa, "Buscar folio, placa o auto..." | 1909–1920, 1944–1953 | — | [ ] |
| OP-03 | Kanban de 4 columnas (solo filtro "Activos" y viewport ≠ móvil); punto de color, nombre, contador; vacío "Sin vehículos en esta etapa" | 1957–2001 | — | [ ] |
| OP-04 | Lista/grid para el resto de filtros y móvil; vacío "No se encontraron operaciones con ese filtro." | 2003–2023 | — | [ ] |
| OP-05 | `OrderCard`: folio, badge "Pagado" / "Pendiente Cobro", vehículo, color • placa, hora, chips de servicios, empleados (nombre de pila) o "Sin lavador asignado", total, "Abrir", botón de siguiente estado (verde en Terminado) | 2028–2136 | R: totales; badge refleja saldo | [ ] |
| OP-06 | Intentar entregar sin pago: toast de error "Bloqueado: …", redirección a Caja con la orden preseleccionada | 500–510 | R: regla también en backend | [ ] |
| OP-07 | Avance de estado registra historial `Estado actualizado a "X".` y toast `Orden AW-N movida a "X".` / entrega: `Vehículo AW-N (marca modelo) entregado al cliente.` | 512–531 | R: máquina de estados (H-05) | [ ] |

## 5. Detalle de operación (modal)

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| DT-01 | Overlay `fixed z-50`, `slate-900/60` + `backdrop-blur-xs`; contenedor `max-w-3xl max-h-[90vh]` | 2159–2160 | H-14 (blur depende de versión Tailwind) | [ ] |
| DT-02 | Header navy: folio, marca/modelo • color, tipo, placas, hora; cierre con X | 2162–2183 | — | [ ] |
| DT-03 | Estado Operativo (badge) y Estado de Pago ("Pagado (método)" / "Pendiente de Pago") | 2188–2215 | R: muestra saldo si hay abono | [ ] |
| DT-04 | Botones "Ir a Cobrar ($X)" (si no pagado) y siguiente estado; solo si no está Entregado | 2219–2238 | R: saldo | [ ] |
| DT-05 | Servicios Contratados con duración y precio, "Total Operación" | 2244–2265 | R: precio histórico | [ ] |
| DT-06 | Agregar servicio adicional: select "+ Agregar servicio adicional..." (solo activos no incluidos) y botón "Agregar"; oculto si Entregado | 2268–2296 | V5 (aviso al generar saldo); R: reglas de servicios adicionales | [ ] |
| DT-07 | Empleados Asignados: todos los empleados, "Asignado ✓" / "Asignar"; deshabilitado si Entregado; asignar a una orden En espera la pasa a En proceso | 2305–2341, 535–564 | R: no asignar no disponibles (H-04) | [ ] |
| DT-08 | Observaciones y Cliente; Evidencia Fotográfica (N) | 2348–2371 | — | [ ] |
| DT-09 | Historial de Actividad (hora, texto, usuario) | 2375–2390 | R: actor consistente (H-12) | [ ] |
| DT-10 | Sin cierre con Escape ni clic en el fondo; sin `role="dialog"` | — | Etapa 6 (accesibilidad) | [ ] |

## 6. Empleados

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| EM-01 | Encabezado "Equipo de Lavado Manual" y subtítulo | 2411–2417 | — | [ ] |
| EM-02 | "Nuevo Empleado" visible solo para admin | 2418–2425 | R: permiso en backend | [ ] |
| EM-03 | Tarjeta: avatar con iniciales y color, nombre, puesto | 2447–2458 | — | [ ] |
| EM-04 | "Estado actual": En descanso / "● Ocupado (n)" / "● Disponible" | 2462–2477 | — | [ ] |
| EM-05 | "Vehículos Asignados (n)": botones que abren el detalle; vacío "Sin vehículos en bahía" | 2480–2504 | — | [ ] |
| EM-06 | "Hoy: N autos" | 2509 | V6 (calculado) | [ ] |
| EM-07 | Botón "Marcar Descanso" / "Activar Turno" (cualquier rol) | 2511–2516 | — | [ ] |
| EM-08 | Alta de empleado: iniciales de las dos primeras palabras; color cíclico de 4; `available: true` | 651–670 | H-09 (doble espacio) | [ ] |

## 7. Servicios

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| SV-01 | Banner de permisos: admin verde "Modo Administrador activo…", operador ámbar "Vista de solo lectura (Operador)…" (menciona la barra superior) | 2539–2565 | V7 (el texto del operador menciona la barra de demo) | [ ] |
| SV-02 | Tarjeta: nombre, chip Activo/Inactivo, descripción, "Duración est.", precio; inactivo con `opacity-65` | 2574–2605 | — | [ ] |
| SV-03 | "Editar Precio" (candado si no admin; el bloqueo ocurre en App con toast "Permiso denegado: …") | 2608–2618, 1038–1044 | R: permiso en backend | [ ] |
| SV-04 | "Activar / Desactivar"; toast de error si no es admin | 2619–2628, 1029–1037 | R: permiso en backend | [ ] |
| SV-05 | `EditServiceModal`: nombre, precio (MXN), tiempo estimado, descripción; precio inválido guarda $0 en silencio | 3400–3489 | R: validación de precio (H-10) | [ ] |

## 8. Caja

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| CJ-01 | Barra: estado ("Abierta (Desde hora)"), Fondo Inicial, Efectivo Esperado, Transferencias Hoy | 2737–2775 | R: fórmula y transferencias aparte | [ ] |
| CJ-02 | "Realizar Corte y Cerrar Caja" (rojo; candado si no admin; toast "Solo el Administrador puede realizar el corte y cierre de caja.") | 2778–2790, 1069–1075 | R: permiso en backend | [ ] |
| CJ-03 | Caja cerrada: input "Fondo $" (default 1500) y "Abrir Caja" | 2791–2806 | R: turno nuevo | [ ] |
| CJ-04 | Banda "Resumen de Último Corte": esperado, contado, diferencia | 2811–2832 | V3 (lista de cortes anteriores) | [ ] |
| CJ-05 | "Cuentas Pendientes (n)": cualquier orden con pago pendiente (incluye En espera y En proceso); "Por cobrar" | 2842–2893 | V1 (Total/Abonado/Saldo) | [ ] |
| CJ-06 | Cobro: encabezado, "Total a Pagar", desglose de servicios | 2905–2936 | V1; R: precio histórico | [ ] |
| CJ-07 | Método: Efectivo / Transferencia / Pago Mixto | 2944–2966 | — | [ ] |
| CJ-08 | Efectivo: "Efectivo Recibido (MXN)" (vacío = exacto) y "Cambio a devolver" | 2971–2992 | R: recibido vs aplicado | [ ] |
| CJ-09 | Transferencia: "Folio / Referencia de Transferencia (Opcional)" | 2994–3009 | — | [ ] |
| CJ-10 | Mixto: monto en efectivo y en transferencia, "Suma capturada", "Total restante"; sin campo de referencia ni cambio | 3011–3051 | R: pagos mixtos (H-06) | [ ] |
| CJ-11 | "Confirmar Cobro de $X" (deshabilitado si caja cerrada o monto inválido; sin mensaje explicativo) | 3054–3062 | — | [ ] |
| CJ-12 | Tabla "Pagos Registrados Hoy": Hora, Folio, Vehículo, Método, Referencia, Monto | 3069–3103 | R: filtro por día/turno (H-07) | [ ] |
| CJ-13 | `CloseRegisterModal`: fondo, ventas en efectivo (+), transferencias (banco), efectivo esperado, efectivo contado, diferencia con color | 3554–3640 | V2 (contado vacío y obligatorio) | [ ] |
| CJ-14 | Al abrir caja: toast "Caja abierta correctamente."; al cerrar: "Corte de caja realizado y caja cerrada." | 1060–1068, 1141–1154 | — | [ ] |
| CJ-15 | Preselección de la orden al llegar desde Dashboard, Operaciones o Detalle | 2656–2665, 506–508 | — | [ ] |

## 9. Reportes

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| RP-01 | KPI: Ingresos Hoy, Ingresos Semana, Ingresos Mensuales, Ticket Promedio | 3151–3178 | V4; R: tres familias de reporte | [ ] |
| RP-02 | Gráfica "Ingresos Semanales (MXN)" de 7 barras (la última "Hoy" en verde); etiquetas `$x.xk` y "N autos" | 3203–3232 | V4 | [ ] |
| RP-03 | Badge "Promedio 15 autos/día" | 3198–3200 | V4 (calculado) | [ ] |
| RP-04 | "Métodos de Pago (Hoy)": barra y porcentajes efectivo/transferencia | 3239–3266 | R: ingresos cobrados | [ ] |
| RP-05 | "Servicios Más Vendidos" (top 4) con barra proporcional | 3270–3292 | V4; R: ventas por servicios | [ ] |

## 10. Configuración

| ID | Funcionalidad | Líneas | Cambio | Paridad |
|---|---|---|---|---|
| CF-01 | Tarjeta "Configuración del Negocio", chip "Versión SaaS 1.0" | 3305–3318 | — | [ ] |
| CF-02 | Inputs "Nombre Comercial" ("AutoWash Manual León") y "Prefijo de Folios" ("AW-"): no controlados, sin guardar, sin efecto | 3320–3343 | H-13 (queda conectado a la configuración del negocio) | [ ] |
| CF-03 | Aviso "Regla de Negocio Activa: Bloqueo de Entrega sin Pago" | 3345–3353 | — | [ ] |
| CF-04 | "Sistema de Diseño UI": paleta (Navy `#101B2D`, Primary `#2563EB`, Success `#16A34A`, Warning `#F59E0B`) y 5 badges de estado | 3357–3392 | V7 (solo modo demo) | [ ] |

## 11. Transversales

| ID | Funcionalidad | Cambio | Paridad |
|---|---|---|---|
| TX-01 | `formatCurrency`: `es-MX`, MXN, 2 decimales | R: entrada en centavos | [ ] |
| TX-02 | Horas en `es-MX`, 12 h ("09:42 AM") | R: ISO + zona del negocio | [ ] |
| TX-03 | Paleta y valores arbitrarios (26 tokens: `#101B2D`, `#2563EB`, `#16A34A`, `#DC2626`, `#0B1320`, `#F3F4F6`, `min-h-[40…54px]`, `text-[9px]`, `text-[11px]`, `stroke-[3]`, `active:scale-[0.99]`) | — | [ ] |
| TX-04 | Clases de Tailwind que viven en datos (`STATUS_CONFIG`, `emp.color`, `COLOR_SWATCHES.border`): deben seguir como cadenas literales completas | — | [ ] |
| TX-05 | `viewportMode` ramifica el JSX en 17 puntos (32 referencias): se conserva como contexto, no como breakpoints | — | [ ] |
| TX-06 | Tabs en español y textos exactos de toasts e historial (ver notas por módulo) | — | [ ] |

---

## Datos semilla a conservar (modo demo)

- **Servicios (6):** Lavado Exterior $120 / 25 min; Lavado Interior y Exterior $190 / 45 min; Aspirado Profundo $90 / 20 min; Encerado Manual $250 / 40 min; Lavado de Vestiduras $650 / 120 min; Detallado Automotriz $1,200 / 180 min. Todos activos. El campo `icon` existe en los 6 pero no se usa en ninguna pantalla.
- **Empleados (4):** Carlos Méndez (Lavador Senior, disponible), Luis Hernández (Especialista Detallado, disponible), Javier Torres (Lavador General, disponible), Marcos Silva (Lavador / Secado, **no disponible**).
- **Órdenes (6):** AW-101 En espera; AW-102 En proceso (2 servicios, 2 empleados); AW-103 En revisión; AW-104 Terminado sin pagar; AW-105 Entregado pagado en efectivo ($440); AW-106 Entregado pagado por transferencia ($120, SPEI-884920).
- **Pagos (2):** los de AW-105 y AW-106.
- **Caja:** abierta desde 08:00 AM con fondo de $1,500 (efectivo esperado inicial: $1,940).
- **Catálogos de Recepción:** 6 tipos de vehículo, 8 marcas rápidas, 6 colores.
- **Nota:** los contadores `completedToday` (4, 3, 5, 2) no corresponden a órdenes existentes. Al calcularlos (V6), el demo mostrará otros números.

## Cambios visibles aprobados (ajuste por esta etapa)

| ID | Cambio | Nota de la Etapa 0 |
|---|---|---|
| V1 | Caja: Total, Abonado y Saldo en cuentas con abono previo | Sin cambio |
| V2 | Cierre de caja: "Efectivo contado" vacío y obligatorio | Sin cambio |
| V3 | Caja: lista de cortes anteriores | Sin cambio |
| V4 | Reportes: sin cifras inventadas; "—" cuando no hay periodo previo | Sin cambio |
| V5 | Detalle de operación: **se corrige su redacción** | El prototipo ya oculta "agregar servicio" en órdenes Entregadas. Lo que falta es (a) que el manejador lo valide y (b) un aviso cuando se agrega a una orden ya pagada ("generará un saldo de $X por cobrar"). Se propone ese aviso en lugar del texto original. **Requiere tu confirmación.** |
| V6 | Empleados: "Hoy: N autos" calculado | Sin cambio |
| V7 | Barra de prototipo, selector de viewport y guía de diseño detrás de `VITE_DEMO_MODE` | Se amplía a la guía de diseño de Configuración (CF-04) |

## Cambios visibles propuestos derivados de los nuevos ajustes (NO aprobados)

El mecanismo de reversos, devoluciones y retiros que pediste necesita pantallas. Los casos de uso y reglas se construyen en las Etapas 2–3 sin interfaz; la interfaz se agrega en la Etapa 5d solo si la apruebas.

| ID | Cambio propuesto |
|---|---|
| X1 | Tabla "Pagos Registrados": columnas Cajero y Estado, y acción "Reversar / Devolver" (solo admin) |
| X2 | Botón "Registrar retiro" en Caja (solo admin), con motivo obligatorio |
| X3 | El resumen de cierre desglosa fondo, cobros en efectivo, devoluciones, retiros y esperado |
| X4 | Servicio adicional en orden Terminada: pasa a "En proceso" (ver D-P08 en el registro de decisiones) |
