# Reglas de negocio de AutoWash Manager

**Estado:** borrador de la Etapa 0, pendiente de aprobación. Es la fuente de verdad para el dominio (`src/domain`) y para las pruebas de la Etapa 2.
**Alcance:** reglas que el sistema debe cumplir tanto en el cliente (mock) como, más adelante, en el backend. Nada de esto es código ni infraestructura.
**Referencias:** `H-##` son hallazgos de `prototype-findings.md`; `D-##` y `D-P##` son decisiones de `decisions/decision-log.md`.

---

## 1. Convenciones

1. **Moneda y precisión.** MXN. Todos los importes se manejan como **enteros en centavos** (`…Cents`). La interfaz convierte al capturar y al mostrar. No hay decimales flotantes en el dominio ni en la API (H-18).
2. **Captura de montos.** Texto con máximo 2 decimales; se rechazan vacíos inválidos, negativos, `NaN` y más de 2 decimales. Un valor inválido se informa, **no** se convierte en 0 (H-10, H-18).
3. **Precios.** Se asume que los precios del catálogo son precio final al público. IVA y facturación quedan fuera de alcance.
4. **Tiempo.** Instantes en ISO 8601 UTC. La zona del negocio (`timezone`, por defecto `America/Mexico_City`) se usa para mostrar horas y para el **día de negocio** (D-P05).
5. **Inmutabilidad.** Pagos, ajustes de pago, movimientos de caja, eventos de orden y eventos de auditoría **solo se agregan**. Nada se edita ni se borra; las correcciones son contra-asientos con motivo y autor.
6. **Aislamiento.** Toda entidad lleva `businessId`. El `businessId` sale de la sesión (y, en el backend, del token); **nunca** de un parámetro de pantalla.
7. **Concurrencia.** Órdenes y turnos llevan `version`; las modificaciones envían la versión esperada y fallan si cambió.

## 2. Entidades y campos clave

| Entidad | Campos clave |
|---|---|
| `Business` | `id`, `name`, `folioPrefix`, `folioStart`, `timezone`, `dayCutoffHour`, `allowPartialPayments`, `monthlyGoalCents?`, `branchLabel` |
| `Session` | `userId`, `displayName`, `businessId`, `role` (`admin` \| `operator`) |
| `Service` | `id`, `name`, `description`, `priceCents`, `durationLabel`, `active` |
| `Employee` | `id`, `name`, `role`, `initials`, `color`, `available` |
| `Order` | `id`, `folio`, vehículo, cliente, `status`, `items[]`, `employeeIds[]`, `photos[]`, `createdAt`, `finishedAt?`, `deliveredAt?`, `version` |
| `OrderItem` | `id`, `serviceId`, `nameSnapshot`, `durationSnapshot`, `unitPriceCents`, `source` (`initial` \| `additional`), `addedAt`, `addedBy` |
| `Payment` | `id` (clave de idempotencia), `orderId`, `shiftId`, `tenders[]`, `appliedCents`, `status` (`registered` \| `reversed`), `createdAt`, `createdBy` |
| `Tender` | `method` (`cash` \| `transfer`), `appliedCents`; efectivo: `receivedCents`, `changeCents`; transferencia: `reference?` |
| `PaymentAdjustment` | `id`, `paymentId`, `orderId`, `shiftId`, `kind` (`reversal` \| `refund`), `amountCents`, `refundMethod` (`cash` \| `transfer`), `reasonCode`, `reasonNote`, `authorizedBy`, `createdAt` |
| `RegisterShift` | `id`, `shiftNumber`, `status`, `openedAt/By`, `openingFloatCents`, `closedAt/By?`, `closingSummary?` |
| `CashMovement` | `id`, `shiftId`, `kind` (`opening_float`, `payment_in`, `payment_reversal`, `refund_out`, `withdrawal_out`), `amountCents`, `refId`, `createdAt/By` |
| `OrderEvent` | `at`, `actorId`, `actorName`, `type`, `data` |
| `AuditEvent` | `at`, `actor`, `role`, `action`, `entity`, `before/after`, `reason`, `idempotencyKey`, `requestId` |

## 3. Catálogo de servicios y precios históricos

1. Cada `OrderItem` guarda **nombre, duración y precio al momento de agregarse** (H-11). `Order.totalCents = Σ items.unitPriceCents`.
2. Editar el precio de un servicio solo afecta los ítems que se agreguen **después**. Las órdenes existentes, pagadas o no, no cambian.
3. Los servicios **no se borran**; solo se activan o desactivan. Un servicio inactivo no se puede seleccionar en Recepción ni agregar a una orden (H-03). Las órdenes que ya lo incluyen lo conservan.
4. Validaciones al editar: nombre obligatorio; `priceCents` entero **mayor que 0** (precio 0 requiere decisión, D-P11); duración con texto libre (`durationLabel`) como hoy. Un precio inválido muestra error en lugar de guardarse como $0 (H-10).

## 4. Órdenes y servicios adicionales

1. **Alta** (Recepción): marca y modelo obligatorios; al menos un servicio activo; placas en mayúsculas y sin espacios sobrantes; cliente vacío → "Cliente Mostrador"; observaciones vacías → "Sin observaciones especiales."; teléfono opcional. La orden nace `En espera`, con ítems `initial` y el folio de §12.
2. **Servicio adicional.** Se permite si la orden **no** está `Entregado` (lo exige el backend, no solo la interfaz, H-02/H-05), el servicio está activo y la orden no lo incluye ya.
3. El ítem adicional se agrega con el precio vigente en ese momento. Aumenta el total y, por lo tanto, el **saldo**. No modifica pagos anteriores.
4. Si la orden estaba totalmente pagada, deja de estarlo: su estado de pago derivado pasa a "Pendiente" y no se puede entregar hasta cubrir el saldo. La interfaz avisa del saldo que se genera (V5).
5. **Ejemplo.** Orden con total $440 y pagada. Se agrega un servicio de $100: total $540, cobrado $440, saldo $100. El cobro siguiente es de $100 y los ingresos de la orden son $540 (no $980; H-02).
6. **Efecto en el estado operativo.** Agregar un servicio a una orden `En revisión` o `Terminado` no cambia su estado en el prototipo. Se propone devolverla a `En proceso` (D-P08, requiere aprobación).
7. **Fuera del MVP:** quitar o cancelar un ítem, cancelar una orden y cantidades por servicio (no se puede repetir el mismo servicio). Una corrección de un ítem agregado por error se atiende con una devolución (§5.8).

## 5. Pagos

### 5.1 Definiciones

Para cada orden:

- `total` = suma de sus ítems.
- `cobrado` = suma de `appliedCents` de sus pagos con estado `registered`.
- `devuelto` = suma de sus devoluciones (`refund`).
- `saldo = total − cobrado`. Las devoluciones **no** modifican el saldo ni el estado de la orden (una orden entregada devuelta parcialmente no vuelve a "Pendiente").
- `cobradoNeto = cobrado − devuelto` (solo para reportes).
- **Estado de pago derivado** (no se guarda): `unpaid` (cobrado = 0), `partial` (0 < cobrado < total), `paid` (cobrado = total). La interfaz mantiene los dos rótulos del prototipo: **"Pagado"** y **"Pendiente"**; el abono parcial se ve solo como "Abonado $X" en Caja (V1).
- Un cobro **nunca** puede dejar `cobrado > total`.

### 5.2 Cobro, abonos y saldo

1. Precondiciones: turno abierto (§6), orden con saldo > 0, entre 1 y 2 `tenders` (a lo más uno por método), cada `appliedCents` entero y > 0.
2. En el MVP la pantalla cobra **el saldo completo** (liquidación). Esto cubre el caso de servicio adicional sobre una orden pagada: se cobra solo la diferencia.
3. Un **abono** es un cobro cuyo total aplicado es menor que el saldo (> 0). El dominio y la API lo soportan desde el inicio. La pantalla lo expone únicamente si `Business.allowPartialPayments` es verdadero (por defecto falso; D-P03).
4. La entrega exige `saldo = 0`, sin excepción.
5. **Ejemplo de abono.** Detallado de $1,200: abono de $500 en efectivo → saldo $700. Después, $700 por transferencia → saldo $0, cobrado $1,200.

### 5.3 Efectivo

- El tender de efectivo captura `receivedCents` (opcional: vacío significa "exacto"). Se exige `receivedCents ≥ appliedCents` y `changeCents = receivedCents − appliedCents`.
- Lo que entra a la gaveta es `appliedCents` (el cambio ya salió de la gaveta en el mismo momento).

### 5.4 Transferencia

- El tender de transferencia lleva `reference` opcional. Si se deja vacía se guarda vacía (no se inventa "SPEI-OK"; D-P12).
- Las transferencias son dinero en banco: **nunca** entran al efectivo esperado de la gaveta (§6) y se reportan aparte (§10).

### 5.5 Pago mixto

1. Un pago mixto es **un solo `Payment` con dos tenders** (efectivo y transferencia), ambos > 0. Si uno es 0, es un pago de un solo método.
2. Cada tender afecta su propio cubo: el efectivo, a la gaveta; la transferencia, al banco.
3. El efectivo del pago mixto admite `receivedCents` y cambio, igual que §5.3. La transferencia admite referencia (hoy el prototipo no tiene el campo; H-06).
4. La suma de `appliedCents` debe ser **exactamente** el monto a cobrar, comparada en centavos y sin tolerancia (H-06, H-18).
5. **Ejemplo.** Total a cobrar $540: efectivo $300 (recibe $500, cambio $200) + transferencia $240. Gaveta: +$300. Banco: +$240.

### 5.6 Idempotencia

El `Payment.id` lo genera el cliente y funciona como clave de idempotencia. **No basta con eso**: el backend debe garantizarla (§12.3).

### 5.7 Reverso (corrección de captura)

Sirve para errores de captura: método equivocado, monto equivocado, orden equivocada.

1. Solo `admin`. Requiere `reasonCode` y `reasonNote`.
2. Solo sobre un pago `registered` cuyo `shiftId` sea el **turno abierto actual**. Si el turno ya está cerrado, no se reversa: se hace una devolución (§5.8). Los turnos cerrados no cambian.
3. Efecto: el pago pasa a `reversed`, deja de contar en `cobrado` y en los totales del turno (su efectivo sale del efectivo esperado). La orden recupera su saldo.
4. Si la orden está `Entregado`, el reverso solo se admite junto con los **tenders de reemplazo** en la misma operación atómica (`corregir pago`); así nunca existe una orden entregada con saldo.
5. El pago original queda visible y enlazado al ajuste.

### 5.8 Devolución (al cliente)

1. Solo `admin`; motivo obligatorio. Parcial o total, hasta `cobrado − devuelto` de la orden.
2. Método de devolución: efectivo o transferencia, independiente del método del cobro original.
3. Una devolución en efectivo requiere turno abierto y **no puede exceder** el efectivo esperado en la gaveta (D-P09). Genera un movimiento `refund_out` en el turno **actual**, aunque el cobro original sea de otro turno.
4. No cambia el estado ni el saldo de la orden. Aplica a órdenes en cualquier estado, incluida `Entregado`.

### 5.9 Límites del MVP

No hay reverso parcial, edición ni borrado de pagos, devolución a otra orden, anulación de una devolución ni conciliación bancaria. Cada uno de estos casos se resolvería con un nuevo contra-asiento en una versión posterior.

## 6. Caja: turnos y efectivo esperado

1. **Turno (`RegisterShift`).** Hay **a lo más uno abierto por negocio** (el backend lo garantiza con una escritura condicional). Cada pago, ajuste y movimiento lleva su `shiftId`.
2. **Apertura.** `openingFloatCents` entero ≥ 0 (H-08). La abre cualquier rol y queda registrado quién (paridad con el prototipo; D-P06). Reabrir crea un **turno nuevo**: no arrastra nada del anterior.
3. **Cobros** y devoluciones en efectivo requieren turno abierto. Sin turno: mensaje del prototipo, "La caja está cerrada. Ábrela primero para registrar cobros."
4. **Efectivo esperado del turno** (fórmula única, usada por Dashboard, Caja y cierre):

```
efectivo esperado = fondo inicial
                  + cobros en efectivo del turno        (Σ tenders de efectivo de pagos registrados, netos de cambio)
                  − devoluciones en efectivo del turno   (incluye el efectivo de pagos reversados en el turno)
                  − retiros autorizados del turno
```

5. **Transferencias del turno** = Σ tenders de transferencia de pagos registrados − devoluciones por transferencia. Se muestran aparte y **nunca** suman al efectivo esperado.
6. **Retiros.** Solo `admin`. Importe > 0, motivo obligatorio (depósito a caja fuerte, pago a proveedor, gasto, otro) y no mayor que el efectivo esperado. Requiere turno abierto. Genera un movimiento `withdrawal_out`. "Autorizado" significa que lo registra un `admin`; una solicitud del operador con aprobación posterior queda fuera del MVP.
7. **Cierre.** Solo `admin`. `countedCashCents` es **obligatorio** (V2). El servidor calcula esperado y diferencia (`contado − esperado`) y guarda un resumen inmutable: fondo, cobros en efectivo, devoluciones, retiros, transferencias, esperado, contado, diferencia, quién y cuándo. Se puede cerrar con órdenes pendientes de cobro (se muestra cuántas).
8. **Historial.** Los cortes anteriores se conservan y se listan (V3). Cada turno tiene un número correlativo por negocio.
9. **Ejemplo.** Fondo $1,500. Cobros: P1 $440 efectivo; P2 $120 transferencia; P3 $540 mixto ($300 efectivo + $240 transferencia). Devolución en efectivo de $100. Retiro de $500. Efectivo esperado = 1,500 + 440 + 300 − 100 − 500 = **$1,640**. Transferencias del turno = 120 + 240 = **$360**, fuera de la gaveta.

## 7. Estados operativos

1. Secuencia: `En espera → En proceso → En revisión → Terminado → Entregado`. Solo se permite avanzar **un paso** (H-05). No hay retrocesos en el MVP (D-P08 y D-P13).
2. Asignar el primer empleado a una orden `En espera` la pasa a `En proceso` (paridad).
3. `Terminado` registra `finishedAt`; `Entregado` registra `deliveredAt`.
4. `Entregado` exige `saldo = 0` y venir de `Terminado`. Si hay saldo, el sistema responde con el bloqueo del prototipo y lleva a Caja con la orden preseleccionada. El backend rechaza la transición.
5. Se puede cobrar en cualquier estado anterior a la entrega (paridad: Caja lista todas las órdenes con saldo).
6. Una orden `Entregado` es de solo lectura, salvo devoluciones (§5.8) y correcciones de pago (§5.7).

## 8. Empleados y recepción

1. **Disponibilidad.** Cualquier rol puede marcar descanso o activar turno (paridad). Un empleado no disponible **no puede asignarse**; quitarlo de una orden sí se permite (H-04).
2. **"Ocupado (n)"** se deriva de las órdenes no entregadas asignadas.
3. **"Hoy: N autos"** (V6) = órdenes en las que el empleado estuvo asignado y que llegaron a `Terminado` en el día de negocio (D-P10). Cada empleado asignado cuenta uno.
4. **Alta de empleado** (solo `admin`): nombre obligatorio, se recortan espacios y se colapsan los repetidos. Las iniciales salen de las dos primeras palabras (si hay una sola, sus dos primeras letras; H-09). El color se asigna de forma cíclica entre las clases literales de la paleta.
5. **Teléfono.** Opcional; se normaliza a dígitos. La validación de 10 dígitos queda como decisión (D-P14).
6. **Fotos.** En el MVP siguen siendo las etiquetas simuladas del prototipo. Con S3, cada foto será `{key, label?, takenAt, uploadedBy}`; el límite por orden queda pendiente (D-P15).

## 9. Permisos

Una única tabla en `domain/permissions`. Cada operación verifica el permiso; la interfaz solo lo refleja. En el backend, el rol y el negocio salen del token (grupo de Cognito y claim de negocio), nunca del cuerpo de la petición (H-15).

| Permiso | `admin` | `operator` | Nota |
|---|:-:|:-:|---|
| Ver todas las pantallas operativas | ✔ | ✔ | |
| Crear orden, avanzar estado, asignar, agregar servicio | ✔ | ✔ | |
| Cobrar (`payment.create`) | ✔ | ✔ | |
| Reversar pago y devolver (`payment.reverse`, `payment.refund`) | ✔ | ✘ | Nuevo |
| Abrir turno (`shift.open`) | ✔ | ✔ | Paridad; D-P06 |
| Cerrar turno (`shift.close`) | ✔ | ✘ | |
| Registrar retiro (`cash.withdraw`) | ✔ | ✘ | Nuevo |
| Editar precio, activar o desactivar servicio | ✔ | ✘ | |
| Alta de empleado | ✔ | ✘ | |
| Cambiar disponibilidad de empleado | ✔ | ✔ | Paridad |
| Ver reportes (`report.view`) | ✔ | ✔ | Paridad; D-P07 |
| Editar configuración del negocio | ✔ | ✘ | Hoy sin efecto |

La interfaz conserva el comportamiento del prototipo: los botones restringidos se muestran con candado, son clicables y responden con el toast de error. Se añade `aria-disabled` (Etapa 6).

## 10. Reportes: tres familias separadas

Cada familia tiene su propio origen de datos y su propia definición. No se mezclan en una sola cifra.

### 10.1 Ingresos cobrados (flujo de cobros)

- **Origen:** pagos y devoluciones, por `createdAt` dentro del rango en la zona del negocio.
- `cobrado bruto` = Σ `appliedCents` de pagos `registered` (los reversados no cuentan).
- `devoluciones` = Σ devoluciones del rango.
- `cobrado neto = bruto − devoluciones`.
- Desglose por método (efectivo, transferencia) y conteo de reversos.
- Alimenta: "Ingresos del Día" (Dashboard), "Ingresos Hoy / Semana / Mensuales" y "Métodos de Pago (Hoy)".

### 10.2 Ventas por servicios (lo vendido y entregado)

- **Origen:** ítems de órdenes con `deliveredAt` dentro del rango, con su **precio histórico**.
- `ventas` = Σ `unitPriceCents`; `órdenes entregadas`; `ticket promedio = ventas ÷ órdenes entregadas`.
- Por servicio: cantidad y monto. "Servicios Más Vendidos" ordena por cantidad y luego por monto.
- `por cobrar` = Σ saldos de las órdenes con saldo (foto actual, no del periodo).
- La fecha de reconocimiento de la venta es la entrega (D-P04).

### 10.3 Movimientos de caja (efectivo físico y banco)

- **Origen:** movimientos y resúmenes de turno.
- Por turno: fondo, cobros en efectivo, devoluciones, retiros, esperado, contado y diferencia.
- Bloque aparte: transferencias (banco) cobradas y devueltas.
- Totales por rango y resumen de sobrantes y faltantes.

### 10.4 Conciliación entre familias

La diferencia entre "Ventas" y "Cobrado neto" de un periodo se explica por: órdenes cobradas pero aún no entregadas (anticipos), órdenes entregadas en el periodo y cobradas en otro, y devoluciones. Reportes puede mostrar esa conciliación en una tabla.

### 10.5 Cifras eliminadas

Desaparecen `19080 +`, `78450 +`, "+12.4%", las barras fijas de Lun–Sáb, `Math.max(ingresos, 560)` y "Promedio 15 autos/día" (H-16).

- La semana usa los últimos 7 días de negocio; cada barra muestra el cobrado neto del día y, debajo, los autos entregados ese día.
- "Promedio autos/día" es el promedio de esos 7 días.
- "Meta mensual" sale de `monthlyGoalCents`; si no está definida, no se muestra.
- La comparación con el periodo anterior muestra "—" si no hay datos previos.

## 11. Auditoría e historial

1. El historial de la orden pasa a **eventos estructurados** (`OrderEvent`) con `actorName` tomado de la sesión. Se unifican los nombres que hoy son inconsistentes (H-12). El texto visible mantiene las frases del prototipo.
2. Toda operación financiera (cobro, reverso, devolución, retiro, apertura y cierre de turno) y todo cambio de permisos o de precio escribe un `AuditEvent` inmutable.
3. "Actividad Reciente" (Dashboard) ordena por `at` descendente y toma los 6 más recientes (H-01).

## 12. Folios, identificadores, idempotencia y configuración

### 12.1 Folios

1. Folio = `Business.folioPrefix` + número. El número sale de un **contador por negocio** que empieza en `folioStart` (en el demo, 101).
2. El incremento y la creación de la orden son **una sola operación atómica** en el backend: contador y orden se escriben juntos, con una condición de unicidad sobre el folio. Así no hay folios repetidos ni huecos por fallos a medias.
3. Un folio nunca se reutiliza ni se edita. Cambiar el prefijo afecta solo a órdenes nuevas.
4. La creación de orden es idempotente con un `clientOrderId` (§12.3).
5. En el mock, el contador vive en el repositorio y se prueba con el mismo contrato.

### 12.2 Identificadores

Los ids de entidades los genera el servidor (opacos). El cliente genera UUID únicamente como **claves de idempotencia** (`Payment.id`, `clientOrderId` y claves de apertura, cierre, ajuste y retiro). `crypto.randomUUID()` requiere contexto seguro (HTTPS o `localhost`).

### 12.3 Contrato de idempotencia en el backend

Un UUID del cliente **no es suficiente**. El backend debe hacer cumplir lo siguiente con escrituras condicionales o transacciones (`TransactWriteItems` con `ConditionExpression`, o un mecanismo equivalente):

1. **Registro por clave.** Se guarda un registro por `(businessId, operación, clave)` con la huella (hash) de la petición y la respuesta resultante. Se crea con `attribute_not_exists` **dentro de la misma transacción** que las escrituras de negocio.
2. **Reintento idéntico** (misma clave y misma huella): devuelve la respuesta guardada, sin duplicar efectos.
3. **Misma clave con cuerpo distinto:** rechazo `422 IDEMPOTENCY_KEY_REUSED`.
4. **Doble envío simultáneo:** la condición falla en el segundo; responde `409 REQUEST_IN_PROGRESS` y el cliente reintenta con la misma clave.
5. **Protecciones independientes de la clave** (para claves distintas sobre lo mismo):
   - Control de versión de la orden (`version = :esperada`).
   - Guarda de saldo: `cobrado + :monto ≤ total`, de modo que dos cobros concurrentes no pueden cobrar de más.
   - Un solo turno abierto por negocio (puntero condicional).
   - El id del pago es la clave: un segundo `Put` con el mismo id falla.
6. **Retención** de los registros de idempotencia: mínimo 24 h (D-P16).
7. **Alcance:** crear orden, cobrar, ajustar un pago, registrar retiro, abrir turno y cerrar turno.
8. En el mock se implementa la misma semántica, de modo que las pruebas del dominio y de los casos de uso verifican el contrato.

### 12.4 Configuración del negocio

`name`, `folioPrefix`, `folioStart` (inmutable tras la primera orden), `timezone`, `dayCutoffHour` (0 por defecto), `allowPartialPayments` (falso), `monthlyGoalCents`, `branchLabel`. Los textos fijos "Sucursal Matriz León" y "Turno Matutino" dejan de estar en el código (H-17); el nombre del turno se deriva de la hora de apertura o se configura (D-P17).

---

## 13. Escenarios de aceptación (base de las pruebas de la Etapa 2)

| # | Escenario | Resultado esperado |
|---|---|---|
| S1 | Orden de $440 pagada + servicio adicional de $100, luego cobro del saldo | Saldo $100 tras agregar; cobro de $100; cobrado $540; ingresos $540 |
| S2 | Abono de $500 sobre $1,200, luego $700 | Saldo $700 y luego $0; no se puede entregar entre ambos |
| S3 | Cobro que excede el saldo | Rechazado; `cobrado` no cambia |
| S4 | Pago mixto $300 efectivo (recibe $500) + $240 transferencia | Cambio $200; gaveta +$300; banco +$240; suma exacta |
| S5 | Pago mixto con suma distinta a $0.01 | Rechazado (sin tolerancia) |
| S6 | Transferencia | Nunca suma al efectivo esperado |
| S7 | Ejemplo de §6.9 | Efectivo esperado $1,640; transferencias $360 |
| S8 | Reabrir caja después de cerrar | Turno nuevo; esperado = nuevo fondo; el corte anterior sigue en el historial |
| S9 | Abrir caja con fondo negativo o inválido | Rechazado |
| S10 | Dos turnos abiertos a la vez | Rechazado |
| S11 | Cierre sin conteo | Rechazado |
| S12 | Editar precio de un servicio con órdenes existentes | Los totales de esas órdenes no cambian |
| S13 | Reverso de un pago del turno abierto | Pago `reversed`; el efectivo sale del esperado; el saldo vuelve |
| S14 | Reverso de un pago de un turno cerrado | Rechazado; se ofrece devolución |
| S15 | Reverso de pago en orden `Entregado` sin reemplazo | Rechazado; con reemplazo atómico, aceptado |
| S16 | Devolución en efectivo mayor al efectivo esperado | Rechazada |
| S17 | Devolución en orden `Entregado` | Aceptada; estado y saldo no cambian; el neto del reporte baja |
| S18 | Retiro por `operator` | Rechazado por permiso |
| S19 | Misma clave de pago enviada dos veces | Un solo pago; la segunda respuesta es idéntica |
| S20 | Misma clave con monto distinto | `IDEMPOTENCY_KEY_REUSED` |
| S21 | Dos cobros distintos concurrentes que juntos exceden el saldo | Solo uno procede |
| S22 | Dos órdenes creadas a la vez | Folios consecutivos y distintos; sin huecos |
| S23 | Servicio inactivo en Recepción o como adicional | Rechazado |
| S24 | Empleado no disponible | No se puede asignar; sí quitar |
| S25 | Entregar con saldo > 0 | Rechazado en dominio y en backend |
| S26 | Agregar servicio a orden `Entregado` | Rechazado |
| S27 | Dos negocios sembrados | Ninguna consulta de uno devuelve datos del otro |
| S28 | Reportes del mismo periodo | Tres familias con cifras separadas; la conciliación cuadra |
| S29 | Cada permiso de §9 | `operator` rechazado donde corresponde |
| S30 | "Actividad Reciente" | Los 6 eventos más recientes por fecha |
