# Registro de decisiones técnicas

**Estado:** Etapa 0, pendiente de revisión.
**Convención:** `D-##` decisión **aprobada** (por tu aprobación conceptual y tus ajustes). `D-P##` decisión **propuesta**: necesita tu respuesta antes de la etapa indicada.
**Versiones de paquetes:** consultadas con `npm view` el 12 de diciembre de 2026. **No se instaló nada**; las compatibilidades se leyeron de las `peerDependencies` y `engines` publicadas y deben reconfirmarse al instalar en la Etapa 1.

---

## 1. Decisiones aprobadas

| ID | Decisión | Origen |
|---|---|---|
| D-01 | Arquitectura en capas: `domain` (reglas puras), `application` (casos de uso y puertos), `infrastructure` (mock hoy, AWS mañana). React solo en `app`, `features`, `shared`, `state` y `auth`. | Plan aprobado |
| D-02 | Aislamiento por `businessId` desde el inicio. El `businessId` sale de la sesión y del token, nunca de la pantalla. Los repositorios se crean ya acotados al negocio. | Plan aprobado |
| D-03 | Dinero en centavos enteros; sin decimales flotantes. | Plan aprobado |
| D-04 | Registros financieros inmutables. Reverso y devolución auditables y limitados en el MVP (solo admin, con motivo, sin edición ni borrado). Ver `business-rules.md` §5.7–5.9. | Ajuste 4 |
| D-05 | La idempotencia de pagos (y de alta de orden, ajustes, retiros y turnos) se garantiza **también en backend** con escrituras condicionales o mecanismo equivalente; el UUID del cliente es solo la clave. Contrato en `business-rules.md` §12.3. | Ajuste 1 |
| D-06 | Efectivo esperado = fondo inicial + cobros en efectivo − devoluciones y retiros autorizados. Fórmula única para Dashboard, Caja y cierre. | Ajuste 2 |
| D-07 | Las transferencias se contabilizan aparte del efectivo físico y nunca entran al efectivo esperado. | Ajuste 3 |
| D-08 | Abonos, saldo y pagos mixtos definidos: `saldo = total − cobrado`; el dominio soporta abonos; el pago mixto es un solo pago con dos tenders; comparación exacta en centavos. | Ajuste 5 |
| D-09 | Reportes en tres familias separadas: ingresos cobrados, ventas por servicios y movimientos de caja. | Ajuste 6 |
| D-10 | Folios por negocio con generación **atómica en backend** (contador y orden en una sola operación, condición de unicidad). | Ajuste 7 |
| D-11 | API orientada a operaciones y pantallas, **no** uno por caso de uso. Borrador en la sección 3. | Ajuste 8 |
| D-12 | Siete cambios visibles (V1–V7), con la reformulación de V5 pendiente de tu confirmación. Ver `parity-checklist.md`. | Tu mensaje |
| D-13 | Alcance actual: solo la Etapa 0. Sin proyecto Vite, sin instalar dependencias, sin tocar el prototipo y sin código. | Tu mensaje |

## 2. Decisiones propuestas

### 2.1 Pila tecnológica

| ID | Tema | Recomendación | Evidencia | Antes de |
|---|---|---|---|---|
| D-P01 | Tailwind v3.4 o v4 | **v4** (última publicada: 4.3.5) con plugin de Vite. Si el cotejo visual de la Etapa 1 muestra diferencias no aceptables en sombras o radios, se ajustan con `@theme`. | `tailwind-verification.md` | Etapa 1 |
| D-P02 | Versión de TypeScript | **Fijar 6.0.x (6.0.3)**. La última publicada es 7.0.2, pero `typescript-eslint` 8.75.0 declara `typescript >=4.8.4 <6.1.0`. | `npm view typescript-eslint peerDependencies` | Etapa 1 |
| D-P18 | Versión mínima de Node | **≥ 22.12** (o 20.19). Vite 8.4.2 y `@vitejs/plugin-react` 6.3.1 piden `^20.19.0 \|\| >=22.12.0`. Necesito saber qué Node tienes. | `npm view vite engines` | Etapa 1 |
| D-P19 | Enrutador | **`react-router-dom` 7.18.7** (pide Node ≥ 20): botón atrás en tablet, enlaces directos y la ruta de retorno de Cognito. | `npm view react-router-dom` | Etapa 1 |
| D-P23 | Íconos | **`lucide-react` 1.91.0** (peer React hasta 19). Verificar que los 33 íconos usados existen con el mismo nombre en 1.x (hay renombres históricos) y **quitar los 7 sin uso**. Si falta alguno, se importa con su alias o nombre nuevo. | `prototype-findings.md` H-23 | Etapa 1 |
| D-P24 | Persistencia del mock | Opcional con `VITE_MOCK_PERSIST` (localStorage) para demos en tablet; desactivada por defecto. | — | Etapa 3 |
| D-P27 | Estado del servidor | Ninguna librería ahora; evaluar TanStack Query al integrar, afectando solo a `state/`. | — | Integración |
| D-P28 | Validación en la frontera de la API | `zod` (o equivalente) al integrar, no antes. | — | Integración |
| D-P26 | Dominio compartido con Lambda | Mantener `src/domain` y extraerlo a un paquete al empezar el backend. No monorepo ahora. | — | Integración |

**Compatibilidades leídas (sin instalar):**

| Paquete | Última publicada | Requisito relevante |
|---|---|---|
| `react`, `react-dom` | 19.3.1 | — |
| `vite` | 8.4.2 | Node `^20.19.0 \|\| >=22.12.0` |
| `@vitejs/plugin-react` | 6.3.1 | `vite ^8`; Node `^20.19.0 \|\| >=22.12.0` |
| `tailwindcss`, `@tailwindcss/vite` | 4.3.5 | Plugin acepta `vite ^5.2 \|\| ^6 \|\| ^7 \|\| ^8` |
| `typescript` | 7.0.2 | **Incompatible con `typescript-eslint` 8.75.0**; usar 6.0.3 |
| `typescript-eslint` | 8.75.0 | `eslint ^8.57 \|\| ^9 \|\| ^10`; `typescript >=4.8.4 <6.1.0` |
| `eslint` | 10.17.0 | Dentro del rango del punto anterior |
| `eslint-plugin-react-hooks` | 7.1.1 | `eslint` hasta ^10 |
| `vitest` | 5.1.2 | `vite ^6.4 \|\| ^7 \|\| ^8` |
| `react-router-dom` | 7.18.7 | Node ≥ 20 |
| `lucide-react` | 1.91.0 | `react` hasta ^19 |

### 2.2 Reglas de negocio

| ID | Tema | Recomendación | Antes de |
|---|---|---|---|
| D-P03 | Abonos parciales en la interfaz | El dominio y la API los soportan; la pantalla solo cobra el saldo completo salvo que `allowPartialPayments` sea verdadero (por defecto falso). Para anticipos del Detallado de $1,200 conviene activarlo. | Etapa 5d |
| D-P04 | Cuándo cuenta una venta por servicio | **Fecha de entrega**. Alternativa: fecha de creación. | Etapa 2 |
| D-P05 | Qué es "hoy" | Día calendario en la zona del negocio, con `dayCutoffHour` configurable (0 por defecto). El efectivo esperado siempre usa el turno, no el día. | Etapa 2 |
| D-P06 | Quién abre caja | Ambos roles (paridad con el prototipo), registrando quién. | Etapa 2 |
| D-P07 | Quién ve Reportes | Ambos roles (paridad). Alternativa: solo admin, porque muestra ingresos. | Etapa 2 |
| D-P08 | Servicio adicional en orden En revisión o Terminado | **Devolverla a En proceso** (hay trabajo nuevo sin hacer). Hoy no cambia de estado. Es un cambio visible (X4). | Etapa 5c |
| D-P09 | Devolución en efectivo | Bloquear si excede el efectivo esperado de la gaveta. | Etapa 2 |
| D-P10 | "Hoy: N autos" por empleado | Órdenes en las que estuvo asignado y que llegaron a Terminado en el día de negocio. | Etapa 2 |
| D-P11 | Servicio con precio $0 | No permitirlo (precio entero > 0). Alternativa: permitir cortesías explícitas. | Etapa 2 |
| D-P12 | Referencia de transferencia vacía | Guardarla vacía y mostrar "—". Hoy se rellena con "SPEI-OK", que simula un dato. | Etapa 5d |
| D-P13 | Retroceso de estado | No en el MVP. Alternativa: acción "reabrir" solo para admin, con motivo. | Etapa 2 |
| D-P14 | Validar teléfono | Normalizar a dígitos; avisar (sin bloquear) si no tiene 10. | Etapa 5b |
| D-P15 | Límite de fotos por orden | Definir antes de conectar S3 (por ejemplo 12, con compresión en el cliente). | Integración |
| D-P16 | Retención de claves de idempotencia | 24 h como mínimo; recomendado 7 días. | Integración |
| D-P17 | Nombre del turno ("Turno Matutino") | Derivarlo de la hora de apertura o hacerlo configurable. | Etapa 5d |
| D-P20 | Interfaz de reversos, devoluciones y retiros | Construir el dominio y la API sin interfaz; agregar X1–X3 en la Etapa 5d solo con tu aprobación. | Etapa 5d |
| D-P21 | Sucursales | MVP con una sola sucursal por negocio (texto en configuración). Hay que decidir antes de DynamoDB si folios y turnos serán por negocio o por sucursal. | Integración |
| D-P22 | Cancelación de órdenes | Fuera del MVP; una cancelación se resuelve con devolución total. Alternativa: estado "Cancelada". | Etapa 2 |

## 3. Borrador del contrato de API (D-11)

**Principio:** las lecturas se agregan por pantalla; las escrituras se agrupan por recurso. Los casos de uso del frontend **no** se traducen uno a uno en rutas. Se afina en la Etapa 6 con los patrones de acceso de DynamoDB.

| Área | Operación | Ruta propuesta | Consumida por | Idempotente |
|---|---|---|---|---|
| Sesión | Usuario, rol, negocio y configuración | `GET /session` | Todas | — |
| Configuración | Leer y editar | `GET`, `PATCH /business/settings` | Configuración | — |
| Catálogo | Listar, crear, editar precio o activar/desactivar | `GET`, `POST /services`; `PATCH /services/{id}` | Servicios, Recepción, Detalle | — |
| Personal | Listar, alta, disponibilidad | `GET`, `POST /employees`; `PATCH /employees/{id}` | Empleados, Detalle | — |
| Órdenes | Alta | `POST /orders` | Recepción | **Sí** (`clientOrderId`) |
| Órdenes | Lista con filtros (estado, búsqueda) | `GET /orders` | Operaciones, Dashboard, Caja | — |
| Órdenes | Detalle (ítems, pagos, eventos, fotos) | `GET /orders/{id}` | Detalle | — |
| Órdenes | Cambios operativos (avanzar, asignar/quitar, agregar servicio, agregar foto) en **una lista de comandos tipados**, atómica | `POST /orders/{id}/commands` | Operaciones, Detalle | Control por `version` |
| Fotos | URL firmada de subida | `POST /orders/{id}/photos/upload-url` | Recepción, Detalle | — |
| Cobros | Cobrar (1 o 2 tenders) | `POST /orders/{id}/payments` | Caja | **Sí** |
| Cobros | Reversar, devolver o corregir | `POST /payments/{id}/adjustments` | Caja (admin) | **Sí** |
| Caja | Turno actual con resumen | `GET /cash/shifts/current` | Caja, Dashboard | — |
| Caja | Abrir turno | `POST /cash/shifts` | Caja | **Sí** |
| Caja | Cerrar turno | `POST /cash/shifts/{id}/close` | Caja | **Sí** |
| Caja | Registrar retiro | `POST /cash/shifts/{id}/withdrawals` | Caja (admin) | **Sí** |
| Caja | Historial de cortes | `GET /cash/shifts` | Caja | — |
| Dashboard | KPIs y actividad reciente del día | `GET /dashboard` | Dashboard | — |
| Reportes | Las tres familias | `GET /reports/income`, `/reports/sales`, `/reports/cash` | Reportes | — |

**Errores de dominio comunes:** `FORBIDDEN`, `VERSION_CONFLICT`, `BALANCE_EXCEEDED`, `SHIFT_CLOSED`, `INVALID_TRANSITION`, `IDEMPOTENCY_KEY_REUSED`, `REQUEST_IN_PROGRESS`.

**Pendiente (D-P25):** cuántas funciones Lambda. Opciones: una por área (órdenes, cobros y caja, catálogo y personal, reportes) con enrutamiento interno, o una por ruta. Recomendación: por área, reutilizando el mismo dominio.

## 4. Preguntas que necesito que me respondas

1. ¿Qué versión de Node tienes instalada? (decide D-P18)
2. ¿En qué entorno viste el prototipo y se ve el desenfoque del fondo al abrir el detalle de una orden? (ver `tailwind-verification.md`)
3. ¿Aprobas V5 reformulada (aviso de saldo al agregar servicio a una orden pagada)?
4. ¿Apruebas la interfaz de reversos, devoluciones y retiros (X1–X3) para la Etapa 5d?
5. ¿Prefieres que capture yo las imágenes de referencia en mi entorno temporal o las tomas tú? (ver `reference-captures.md`)
