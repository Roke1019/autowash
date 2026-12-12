import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Car,
  ClipboardList,
  Users,
  Sparkles,
  Wallet,
  BarChart3,
  Settings,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  UserCheck,
  ShieldCheck,
  Lock,
  Unlock,
  Camera,
  Phone,
  FileText,
  ArrowRight,
  DollarSign,
  CreditCard,
  Banknote,
  X,
  ChevronRight,
  Wrench,
  Eye,
  Tablet,
  Monitor,
  Smartphone,
  PlusCircle,
  Trash2,
  Check,
  History,
  Droplets,
  ShieldAlert,
  TrendingUp,
  Award,
  Receipt
} from 'lucide-react';

// --- DATOS INICIALES REALISTAS (MÉXICO - MXN) ---
const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    name: 'Lavado Exterior',
    description: 'Prelavado a presión, shampoo neutro biodegradable, lavado de rines y llantas, secado con microfibra.',
    price: 120,
    duration: '25 min',
    active: true,
    icon: 'droplets'
  },
  {
    id: 'srv-2',
    name: 'Lavado Interior y Exterior',
    description: 'Lavado completo de carrocería, aspirado profundo de cabina y cajuela, limpieza de tablero y cristales.',
    price: 190,
    duration: '45 min',
    active: true,
    icon: 'car'
  },
  {
    id: 'srv-3',
    name: 'Aspirado Profundo',
    description: 'Aspirado detallado de alfombras, asientos, ranuras y cajuela con aromatizante incluido.',
    price: 90,
    duration: '20 min',
    active: true,
    icon: 'wind'
  },
  {
    id: 'srv-4',
    name: 'Encerado Manual',
    description: 'Aplicación manual de cera de carnauba protectora contra rayos UV y brillo espejo.',
    price: 250,
    duration: '40 min',
    active: true,
    icon: 'sparkles'
  },
  {
    id: 'srv-5',
    name: 'Lavado de Vestiduras',
    description: 'Inyección-succión de asientos de tela o hidratación profunda de piel y paneles de puerta.',
    price: 650,
    duration: '120 min',
    active: true,
    icon: 'shield'
  },
  {
    id: 'srv-6',
    name: 'Detallado Automotriz',
    description: 'Descontaminado de pintura, pulido fino, encerado cerámico, limpieza de motor y acondicionado interior.',
    price: 1200,
    duration: '180 min',
    active: true,
    icon: 'award'
  }
];

const INITIAL_EMPLOYEES = [
  {
    id: 'emp-1',
    name: 'Carlos Méndez',
    role: 'Lavador Senior',
    initials: 'CM',
    color: 'bg-blue-600',
    available: true,
    completedToday: 4
  },
  {
    id: 'emp-2',
    name: 'Luis Hernández',
    role: 'Especialista Detallado',
    initials: 'LH',
    color: 'bg-emerald-600',
    available: true,
    completedToday: 3
  },
  {
    id: 'emp-3',
    name: 'Javier Torres',
    role: 'Lavador General',
    initials: 'JT',
    color: 'bg-indigo-600',
    available: true,
    completedToday: 5
  },
  {
    id: 'emp-4',
    name: 'Marcos Silva',
    role: 'Lavador / Secado',
    initials: 'MS',
    color: 'bg-amber-600',
    available: false,
    completedToday: 2
  }
];

const INITIAL_ORDERS = [
  {
    id: 'ord-101',
    folio: 'AW-101',
    plate: 'GTO-482-A',
    brand: 'Nissan',
    model: 'Versa',
    color: 'Blanco',
    colorHex: '#FFFFFF',
    vehicleType: 'Sedán',
    customerName: 'Roberto Gómez',
    customerPhone: '477 234 8910',
    serviceIds: ['srv-2'],
    employeeIds: [],
    status: 'En espera',
    paymentStatus: 'Pendiente',
    paidAmount: 0,
    paymentMethod: null,
    createdAt: '10:45 AM',
    observations: 'Cuidado con el espejo retrovisor izquierdo, está ligeramente flojo.',
    photos: ['Frente sin golpes', 'Costado izquierdo OK'],
    history: [
      { time: '10:45 AM', text: 'Vehículo recibido en patio y registrado en sistema.', user: 'Recepción' }
    ]
  },
  {
    id: 'ord-102',
    folio: 'AW-102',
    plate: 'GUA-910-C',
    brand: 'Mazda',
    model: 'CX-5',
    color: 'Gris Titanio',
    colorHex: '#6B7280',
    vehicleType: 'SUV',
    customerName: 'Ana Sofía Martínez',
    customerPhone: '477 891 2234',
    serviceIds: ['srv-2', 'srv-4'],
    employeeIds: ['emp-1', 'emp-3'],
    status: 'En proceso',
    paymentStatus: 'Pendiente',
    paidAmount: 0,
    paymentMethod: null,
    createdAt: '10:15 AM',
    observations: 'Cliente solicita aromatizante de carro nuevo.',
    photos: ['Carrocería general', 'Rines delanteros'],
    history: [
      { time: '10:15 AM', text: 'Vehículo recibido en recepción.', user: 'Recepción' },
      { time: '10:20 AM', text: 'Asignado a Carlos Méndez y Javier Torres. Inicia lavado.', user: 'Admin' }
    ]
  },
  {
    id: 'ord-103',
    folio: 'AW-103',
    plate: 'GTO-119-B',
    brand: 'Toyota',
    model: 'Hilux',
    color: 'Plata',
    colorHex: '#CBD5E1',
    vehicleType: 'Pickup',
    customerName: 'Ing. Fernando Ruiz',
    customerPhone: '477 556 7801',
    serviceIds: ['srv-1', 'srv-3'],
    employeeIds: ['emp-2'],
    status: 'En revisión',
    paymentStatus: 'Pendiente',
    paidAmount: 0,
    paymentMethod: null,
    createdAt: '09:50 AM',
    observations: 'Lodo ligero en tolvas traseras, lavar bien por debajo.',
    photos: ['Batea trasera', 'Frente'],
    history: [
      { time: '09:50 AM', text: 'Vehículo recibido en patio.', user: 'Recepción' },
      { time: '09:55 AM', text: 'Asignado a Luis Hernández.', user: 'Recepción' },
      { time: '10:40 AM', text: 'Lavado finalizado, pasa a inspección de calidad.', user: 'Luis Hernández' }
    ]
  },
  {
    id: 'ord-104',
    folio: 'AW-104',
    plate: 'GUA-774-D',
    brand: 'Honda',
    model: 'Civic',
    color: 'Rojo',
    colorHex: '#DC2626',
    vehicleType: 'Sedán',
    customerName: 'Valeria Navarro',
    customerPhone: '477 312 0944',
    serviceIds: ['srv-2'],
    employeeIds: ['emp-1'],
    status: 'Terminado',
    paymentStatus: 'Pendiente',
    paidAmount: 0,
    paymentMethod: null,
    createdAt: '09:20 AM',
    observations: 'Sin observaciones.',
    photos: ['Vista 3/4 delantera'],
    history: [
      { time: '09:20 AM', text: 'Vehículo recibido.', user: 'Recepción' },
      { time: '10:10 AM', text: 'Inspección aprobada. Trabajo terminado listo para cobro.', user: 'Admin' }
    ]
  },
  {
    id: 'ord-105',
    folio: 'AW-105',
    plate: 'GTO-305-E',
    brand: 'Kia',
    model: 'Sportage',
    color: 'Negro',
    colorHex: '#111827',
    vehicleType: 'SUV',
    customerName: 'Jorge Ramírez',
    customerPhone: '477 604 1122',
    serviceIds: ['srv-2', 'srv-4'],
    employeeIds: ['emp-2'],
    status: 'Entregado',
    paymentStatus: 'Pagado',
    paidAmount: 440,
    paymentMethod: 'Efectivo',
    createdAt: '08:30 AM',
    observations: 'Secar con microfibra limpia para evitar marcas de agua.',
    photos: ['Estado inicial'],
    history: [
      { time: '08:30 AM', text: 'Vehículo recibido.', user: 'Recepción' },
      { time: '09:35 AM', text: 'Trabajo terminado e inspeccionado.', user: 'Luis Hernández' },
      { time: '09:42 AM', text: 'Pago registrado ($440.00 MXN - Efectivo).', user: 'Recepción' },
      { time: '09:45 AM', text: 'Vehículo entregado al cliente.', user: 'Recepción' }
    ]
  },
  {
    id: 'ord-106',
    folio: 'AW-106',
    plate: 'GUA-551-F',
    brand: 'Volkswagen',
    model: 'Jetta',
    color: 'Azul Marino',
    colorHex: '#1E3A8A',
    vehicleType: 'Sedán',
    customerName: 'Daniela Ortiz',
    customerPhone: '477 998 4412',
    serviceIds: ['srv-1'],
    employeeIds: ['emp-3'],
    status: 'Entregado',
    paymentStatus: 'Pagado',
    paidAmount: 120,
    paymentMethod: 'Transferencia',
    createdAt: '08:45 AM',
    observations: 'Ninguna.',
    photos: ['Frente'],
    history: [
      { time: '08:45 AM', text: 'Vehículo recibido.', user: 'Recepción' },
      { time: '09:15 AM', text: 'Pago por transferencia ($120.00 MXN) y entrega.', user: 'Recepción' }
    ]
  }
];

const INITIAL_PAYMENTS = [
  {
    id: 'pay-1',
    folio: 'AW-105',
    vehicle: 'Kia Sportage (Negro)',
    amount: 440,
    method: 'Efectivo',
    cashAmount: 440,
    transferAmount: 0,
    reference: '-',
    time: '09:42 AM',
    cashier: 'Recepción'
  },
  {
    id: 'pay-2',
    folio: 'AW-106',
    vehicle: 'Volkswagen Jetta (Azul)',
    amount: 120,
    method: 'Transferencia',
    cashAmount: 0,
    transferAmount: 120,
    reference: 'SPEI-884920',
    time: '09:15 AM',
    cashier: 'Recepción'
  }
];

// --- UTILIDADES ---
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2
  }).format(amount || 0);
};

const getCurrentTime = () => {
  const now = new Date();
  return now.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: true });
};

const STATUS_CONFIG = {
  'En espera': {
    badge: 'bg-amber-100 text-amber-800 border-amber-300',
    dot: 'bg-amber-500',
    border: 'border-l-4 border-l-amber-500',
    next: 'En proceso',
    nextLabel: 'Iniciar Lavado'
  },
  'En proceso': {
    badge: 'bg-blue-100 text-blue-800 border-blue-300',
    dot: 'bg-blue-600',
    border: 'border-l-4 border-l-blue-600',
    next: 'En revisión',
    nextLabel: 'Pasar a Revisión'
  },
  'En revisión': {
    badge: 'bg-purple-100 text-purple-800 border-purple-300',
    dot: 'bg-purple-600',
    border: 'border-l-4 border-l-purple-600',
    next: 'Terminado',
    nextLabel: 'Aprobar Calidad'
  },
  'Terminado': {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    dot: 'bg-emerald-600',
    border: 'border-l-4 border-l-emerald-600',
    next: 'Entregado',
    nextLabel: 'Entregar Vehículo'
  },
  'Entregado': {
    badge: 'bg-slate-200 text-slate-700 border-slate-300',
    dot: 'bg-slate-500',
    border: 'border-l-4 border-l-slate-400',
    next: null,
    nextLabel: null
  }
};

const BRAND_QUICK_LIST = ['Nissan', 'Chevrolet', 'Volkswagen', 'Toyota', 'Mazda', 'Honda', 'Kia', 'Ford'];
const COLOR_SWATCHES = [
  { name: 'Blanco', hex: '#FFFFFF', border: 'border-slate-300' },
  { name: 'Negro', hex: '#111827', border: 'border-slate-800' },
  { name: 'Gris / Plata', hex: '#94A3B8', border: 'border-slate-400' },
  { name: 'Rojo', hex: '#DC2626', border: 'border-red-700' },
  { name: 'Azul', hex: '#2563EB', border: 'border-blue-700' },
  { name: 'Arena / Café', hex: '#B45309', border: 'border-amber-800' }
];
const VEHICLE_TYPES = ['Sedán', 'SUV', 'Pickup', 'Hatchback', 'Van / Miniván', 'Moto'];

export default function App() {
  // --- ESTADO GLOBAL DE LA APLICACIÓN ---
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userRole, setUserRole] = useState('admin'); // 'admin' | 'operator'
  const [viewportMode, setViewportMode] = useState('tablet'); // 'tablet' | 'desktop' | 'mobile'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [services, setServices] = useState(INITIAL_SERVICES);
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);

  // Estado de Caja
  const [registerState, setRegisterState] = useState({
    isOpen: true,
    openedAt: '08:00 AM',
    initialFloat: 1500,
    closedSummary: null
  });

  // Modales y Notificaciones
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [toast, setToast] = useState(null);
  const [checkoutOrderId, setCheckoutOrderId] = useState(null);
  const [showCloseRegisterModal, setShowCloseRegisterModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [showNewEmployeeModal, setShowNewEmployeeModal] = useState(false);

  // Mostrar notificación temporal
  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 4000);
  };

  // Calcular total de una orden
  const getOrderTotal = (order) => {
    return order.serviceIds.reduce((sum, srvId) => {
      const srv = services.find((s) => s.id === srvId);
      return sum + (srv ? srv.price : 0);
    }, 0);
  };

  // Orden seleccionada actualmente en detalle
  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  // KPIs en tiempo real
  const stats = useMemo(() => {
    const totalToday = orders.length;
    const waiting = orders.filter((o) => o.status === 'En espera').length;
    const inProgress = orders.filter((o) => o.status === 'En proceso').length;
    const inReview = orders.filter((o) => o.status === 'En revisión').length;
    const finished = orders.filter((o) => o.status === 'Terminado').length;
    const delivered = orders.filter((o) => o.status === 'Entregado').length;

    const dailyRevenue = payments.reduce((acc, p) => acc + p.amount, 0);
    const cashSales = payments.reduce((acc, p) => acc + p.cashAmount, 0);
    const transferSales = payments.reduce((acc, p) => acc + p.transferAmount, 0);
    const expectedCashInDrawer = registerState.initialFloat + cashSales;

    return {
      totalToday,
      waiting,
      inProgress,
      inReview,
      finished,
      delivered,
      dailyRevenue,
      cashSales,
      transferSales,
      expectedCashInDrawer
    };
  }, [orders, payments, registerState.initialFloat]);

  // --- ACCIONES DE NEGOCIO ---

  // 1. Registrar nuevo vehículo desde Recepción
  const handleCreateOrder = (newOrderData) => {
    const nextNum = 101 + orders.length;
    const newFolio = `AW-${nextNum}`;
    const newOrder = {
      id: `ord-${Date.now()}`,
      folio: newFolio,
      ...newOrderData,
      employeeIds: [],
      status: 'En espera',
      paymentStatus: 'Pendiente',
      paidAmount: 0,
      paymentMethod: null,
      createdAt: getCurrentTime(),
      history: [
        {
          time: getCurrentTime(),
          text: 'Vehículo recibido en patio y registrado en sistema.',
          user: userRole === 'admin' ? 'Administrador' : 'Operador Recepción'
        }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    notify(`Orden ${newFolio} registrada correctamente. Vehículo en espera.`, 'success');
    setActiveTab('operaciones');
  };

  // 2. Cambiar estado de una operación (CON REGLA ESTRICTA DE COBRO ANTES DE ENTREGA)
  const handleAdvanceStatus = (orderId, targetStatus) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    // REGLA CRÍTICA: No permitir marcar como 'Entregado' si no está 100% Pagado
    if (targetStatus === 'Entregado' && order.paymentStatus !== 'Pagado') {
      notify(
        `Bloqueado: La orden ${order.folio} tiene saldo pendiente. Cobra el servicio en Caja antes de entregar.`,
        'error'
      );
      setCheckoutOrderId(order.id);
      setSelectedOrderId(null);
      setActiveTab('caja');
      return;
    }

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const updatedHistory = [
          ...o.history,
          {
            time: getCurrentTime(),
            text: `Estado actualizado a "${targetStatus}".`,
            user: userRole === 'admin' ? 'Administrador' : 'Operador'
          }
        ];
        return { ...o, status: targetStatus, history: updatedHistory };
      })
    );

    if (targetStatus === 'Entregado') {
      notify(`Vehículo ${order.folio} (${order.brand} ${order.model}) entregado al cliente.`, 'success');
    } else {
      notify(`Orden ${order.folio} movida a "${targetStatus}".`, 'info');
    }
  };

  // 3. Asignar o desasignar empleado a una orden
  const handleToggleEmployeeOnOrder = (orderId, empId) => {
    const emp = employees.find((e) => e.id === empId);
    if (!emp) return;

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const exists = o.employeeIds.includes(empId);
        const newEmpIds = exists
          ? o.employeeIds.filter((id) => id !== empId)
          : [...o.employeeIds, empId];

        const newStatus = !exists && o.status === 'En espera' ? 'En proceso' : o.status;
        const historyEntry = {
          time: getCurrentTime(),
          text: exists
            ? `Se retiró a ${emp.name} de la operación.`
            : `Se asignó a ${emp.name}${newStatus !== o.status ? ' e inició el lavado' : ''}.`,
          user: userRole === 'admin' ? 'Administrador' : 'Operador'
        };

        return {
          ...o,
          employeeIds: newEmpIds,
          status: newStatus,
          history: [...o.history, historyEntry]
        };
      })
    );
  };

  // 4. Agregar servicio adicional a orden existente
  const handleAddServiceToOrder = (orderId, serviceId) => {
    const srv = services.find((s) => s.id === serviceId);
    if (!srv) return;

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        if (o.serviceIds.includes(serviceId)) return o;
        return {
          ...o,
          serviceIds: [...o.serviceIds, serviceId],
          paymentStatus: o.paidAmount >= getOrderTotal(o) + srv.price ? 'Pagado' : 'Pendiente',
          history: [
            ...o.history,
            {
              time: getCurrentTime(),
              text: `Servicio adicional agregado: ${srv.name} (${formatCurrency(srv.price)}).`,
              user: userRole === 'admin' ? 'Administrador' : 'Operador'
            }
          ]
        };
      })
    );
    notify(`Servicio "${srv.name}" agregado a la orden.`, 'success');
  };

  // 5. Procesar pago en Caja
  const handleProcessPayment = ({ orderId, method, cashAmount, transferAmount, reference }) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;

    if (!registerState.isOpen) {
      notify('La caja está cerrada. Ábrela primero para registrar cobros.', 'error');
      return;
    }

    const total = getOrderTotal(order);
    const paymentRecord = {
      id: `pay-${Date.now()}`,
      folio: order.folio,
      vehicle: `${order.brand} ${order.model} (${order.color})`,
      amount: total,
      method,
      cashAmount: Number(cashAmount) || 0,
      transferAmount: Number(transferAmount) || 0,
      reference: reference || '-',
      time: getCurrentTime(),
      cashier: userRole === 'admin' ? 'Administrador' : 'Operador Recepción'
    };

    setPayments((prev) => [paymentRecord, ...prev]);

    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return {
          ...o,
          paymentStatus: 'Pagado',
          paidAmount: total,
          paymentMethod: method,
          history: [
            ...o.history,
            {
              time: getCurrentTime(),
              text: `Pago liquidado (${formatCurrency(total)} - ${method}). Listo para entrega.`,
              user: userRole === 'admin' ? 'Administrador' : 'Operador'
            }
          ]
        };
      })
    );

    setCheckoutOrderId(null);
    notify(`Cobro de ${formatCurrency(total)} registrado para ${order.folio}. Ya puede entregarse.`, 'success');
  };

  // 6. Actualizar precio o estado de servicio (Solo Admin)
  const handleSaveService = (updatedService) => {
    setServices((prev) => prev.map((s) => (s.id === updatedService.id ? updatedService : s)));
    setEditingService(null);
    notify(`Servicio "${updatedService.name}" actualizado correctamente.`, 'success');
  };

  // 7. Agregar nuevo empleado (Solo Admin)
  const handleAddEmployee = (name, role) => {
    const parts = name.trim().split(' ');
    const initials =
      parts.length > 1
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : name.slice(0, 2).toUpperCase();
    const colors = ['bg-blue-600', 'bg-emerald-600', 'bg-purple-600', 'bg-cyan-600'];
    const newEmp = {
      id: `emp-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Lavador General',
      initials,
      color: colors[employees.length % colors.length],
      available: true,
      completedToday: 0
    };
    setEmployees((prev) => [...prev, newEmp]);
    setShowNewEmployeeModal(false);
    notify(`Empleado ${newEmp.name} agregado al equipo.`, 'success');
  };

  // Menú de navegación (8 secciones requeridas)
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'recepcion', label: 'Recepción', icon: PlusCircle, badge: 'Rápido' },
    { id: 'operaciones', label: 'Operaciones', icon: Car, count: orders.filter((o) => o.status !== 'Entregado').length },
    { id: 'empleados', label: 'Empleados', icon: Users },
    { id: 'servicios', label: 'Servicios', icon: Sparkles },
    { id: 'caja', label: 'Caja', icon: Wallet, count: orders.filter((o) => o.paymentStatus === 'Pendiente').length },
    { id: 'reportes', label: 'Reportes', icon: BarChart3 },
    { id: 'configuracion', label: 'Configuración', icon: Settings }
  ];

  // Contenedor adaptativo según el selector de vista de dispositivo
  const viewportWrapperClass =
    viewportMode === 'mobile'
      ? 'max-w-[430px] mx-auto my-2 border-[6px] border-slate-800 rounded-[28px] shadow-2xl overflow-hidden h-[820px]'
      : viewportMode === 'tablet'
      ? 'max-w-[1180px] mx-auto my-2 border-[6px] border-slate-800 rounded-[24px] shadow-2xl overflow-hidden h-[780px]'
      : 'w-full min-h-screen';

  return (
    <div className="min-h-screen bg-slate-200/80 text-slate-900 font-sans antialiased flex flex-col">
      {/* BARRA SUPERIOR DE CONTROL DEL PROTOTIPO (Selector de Rol y Dispositivo) */}
      <div className="bg-[#0B1320] text-slate-300 px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 z-30">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-600/20 text-blue-400 font-semibold border border-blue-500/30">
            <Droplets className="w-3.5 h-3.5" /> PROTOTIPO INTERACTIVO
          </span>
          <span className="hidden sm:inline text-slate-400">
            Flujo en tiempo real • Autolavado 100% Manual
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Selector de Viewport Responsive */}
          <div className="hidden md:flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-700">
            <button
              onClick={() => setViewportMode('tablet')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition ${
                viewportMode === 'tablet'
                  ? 'bg-[#2563EB] text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Vista Tablet Horizontal 10 pulgadas (Principal)"
            >
              <Tablet className="w-3.5 h-3.5" /> Tablet 10"
            </button>
            <button
              onClick={() => setViewportMode('desktop')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition ${
                viewportMode === 'desktop'
                  ? 'bg-[#2563EB] text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Vista Escritorio Completo"
            >
              <Monitor className="w-3.5 h-3.5" /> Escritorio
            </button>
            <button
              onClick={() => setViewportMode('mobile')}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition ${
                viewportMode === 'mobile'
                  ? 'bg-[#2563EB] text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="Vista Teléfono Móvil"
            >
              <Smartphone className="w-3.5 h-3.5" /> Móvil
            </button>
          </div>

          {/* Selector de Rol (Permisos) */}
          <div className="flex items-center bg-slate-900 rounded-lg p-0.5 border border-slate-700">
            <button
              onClick={() => {
                setUserRole('admin');
                notify('Modo Administrador activo: Acceso total a precios y cierre de caja.', 'info');
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition ${
                userRole === 'admin'
                  ? 'bg-emerald-600 text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Administrador
            </button>
            <button
              onClick={() => {
                setUserRole('operator');
                notify('Modo Operador activo: Edición de precios y cierre de caja restringidos.', 'info');
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition ${
                userRole === 'operator'
                  ? 'bg-amber-600 text-white font-medium'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" /> Operador
            </button>
          </div>
        </div>
      </div>

      {/* APLICACIÓN PRINCIPAL AUTOWASH MANAGER */}
      <div className={`bg-[#F3F4F6] flex flex-1 overflow-hidden relative ${viewportWrapperClass}`}>
        {/* SIDEBAR LATERAL (NAVY BLUE #101B2D) */}
        <aside
          className={`${
            viewportMode === 'mobile'
              ? mobileMenuOpen
                ? 'fixed inset-y-0 left-0 z-50 w-64'
                : 'hidden'
              : 'w-60 shrink-0 hidden sm:flex'
          } bg-[#101B2D] text-white flex-col justify-between select-none transition-all`}
        >
          <div>
            {/* Logo Marca */}
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center shadow-md shadow-blue-600/30">
                  <Droplets className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold text-base tracking-tight leading-none text-white">
                    AutoWash
                  </h1>
                  <span className="text-[11px] font-medium text-blue-400 tracking-wider uppercase">
                    Manager Pro
                  </span>
                </div>
              </div>
              {viewportMode === 'mobile' && (
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Navegación 8 Secciones */}
            <nav className="p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all min-h-[46px] ${
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                          isActive ? 'bg-white/20 text-white' : 'bg-blue-500/20 text-blue-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                    {typeof item.count === 'number' && item.count > 0 && (
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                          isActive ? 'bg-white text-[#2563EB]' : 'bg-slate-800 text-slate-200'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Footer Estado de Caja Rápido en Sidebar */}
          <div className="p-4 border-t border-slate-800/80">
            <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-400">Estado de Caja</span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    registerState.isOpen
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      registerState.isOpen ? 'bg-emerald-400' : 'bg-red-400'
                    }`}
                  />
                  {registerState.isOpen ? 'Abierta' : 'Cerrada'}
                </span>
              </div>
              <div className="text-sm font-bold text-white">
                {formatCurrency(stats.expectedCashInDrawer)}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Efectivo en gaveta</div>
            </div>
          </div>
        </aside>

        {/* CONTENIDO PRINCIPAL */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* HEADER SUPERIOR */}
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="sm:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                <LayoutDashboard className="w-5 h-5" />
              </button>
              <div>
                <h2 className="text-lg font-bold text-[#101B2D] leading-tight">
                  {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
                </h2>
                <p className="text-xs text-slate-500 hidden sm:block">
                  Sucursal Matriz León • Operación Manual en Tiempo Real
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Acceso directo táctil a Recepción desde cualquier pantalla */}
              {activeTab !== 'recepcion' && (
                <button
                  onClick={() => setActiveTab('recepcion')}
                  className="bg-[#2563EB] hover:bg-blue-700 active:scale-[0.99] text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm transition min-h-[44px]"
                >
                  <Plus className="w-4 h-4" />
                  <span className={viewportMode === 'mobile' ? 'hidden' : 'inline'}>
                    Nuevo Vehículo
                  </span>
                </button>
              )}

              {/* Indicador de Usuario Activo */}
              <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                    userRole === 'admin' ? 'bg-[#101B2D]' : 'bg-amber-600'
                  }`}
                >
                  {userRole === 'admin' ? 'AD' : 'OP'}
                </div>
                <div className="hidden lg:block text-left">
                  <div className="text-xs font-bold text-slate-800">
                    {userRole === 'admin' ? 'Dueño / Admin' : 'Recepción / Patio'}
                  </div>
                  <div className="text-[11px] text-slate-500">Turno Matutino</div>
                </div>
              </div>
            </div>
          </header>

          {/* NOTIFICACIÓN TOAST */}
          {toast && (
            <div className="px-4 sm:px-6 pt-3 shrink-0">
              <div
                className={`p-3.5 rounded-xl border flex items-center justify-between shadow-sm text-sm font-medium ${
                  toast.type === 'error'
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : toast.type === 'info'
                    ? 'bg-blue-50 border-blue-200 text-blue-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {toast.type === 'error' ? (
                    <AlertCircle className="w-5 h-5 text-[#DC2626] shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                  )}
                  <span>{toast.message}</span>
                </div>
                <button onClick={() => setToast(null)} className="p-1 opacity-70 hover:opacity-100">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ÁREA DE CONTENIDO SCROLLABLE POR MÓDULO */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">
            {activeTab === 'dashboard' && (
              <DashboardView
                stats={stats}
                orders={orders}
                services={services}
                employees={employees}
                registerState={registerState}
                getOrderTotal={getOrderTotal}
                onSelectOrder={(id) => setSelectedOrderId(id)}
                onAdvanceStatus={handleAdvanceStatus}
                onGoToTab={setActiveTab}
                onGoToCheckout={(id) => {
                  setCheckoutOrderId(id);
                  setActiveTab('caja');
                }}
                viewportMode={viewportMode}
              />
            )}

            {activeTab === 'recepcion' && (
              <ReceptionView
                services={services.filter((s) => s.active)}
                onCreateOrder={handleCreateOrder}
                viewportMode={viewportMode}
              />
            )}

            {activeTab === 'operaciones' && (
              <OperationsBoardView
                orders={orders}
                services={services}
                employees={employees}
                getOrderTotal={getOrderTotal}
                onSelectOrder={(id) => setSelectedOrderId(id)}
                onAdvanceStatus={handleAdvanceStatus}
                viewportMode={viewportMode}
              />
            )}

            {activeTab === 'empleados' && (
              <EmployeesView
                employees={employees}
                orders={orders}
                userRole={userRole}
                onToggleAvailability={(empId) => {
                  setEmployees((prev) =>
                    prev.map((e) => (e.id === empId ? { ...e, available: !e.available } : e))
                  );
                }}
                onSelectOrder={(id) => setSelectedOrderId(id)}
                onOpenNewModal={() => setShowNewEmployeeModal(true)}
                viewportMode={viewportMode}
              />
            )}

            {activeTab === 'servicios' && (
              <ServicesCatalogView
                services={services}
                userRole={userRole}
                onToggleActive={(srvId) => {
                  if (userRole !== 'admin') {
                    notify('Solo el Administrador puede activar o desactivar servicios.', 'error');
                    return;
                  }
                  setServices((prev) =>
                    prev.map((s) => (s.id === srvId ? { ...s, active: !s.active } : s))
                  );
                }}
                onEditService={(srv) => {
                  if (userRole !== 'admin') {
                    notify('Permiso denegado: Cambia a rol Administrador para editar precios.', 'error');
                    return;
                  }
                  setEditingService(srv);
                }}
                viewportMode={viewportMode}
              />
            )}

            {activeTab === 'caja' && (
              <CashRegisterView
                orders={orders}
                services={services}
                payments={payments}
                stats={stats}
                registerState={registerState}
                userRole={userRole}
                preselectedOrderId={checkoutOrderId}
                getOrderTotal={getOrderTotal}
                onProcessPayment={handleProcessPayment}
                onOpenRegister={(initialFloat) => {
                  setRegisterState({
                    isOpen: true,
                    openedAt: getCurrentTime(),
                    initialFloat: Number(initialFloat) || 0,
                    closedSummary: null
                  });
                  notify('Caja abierta correctamente.', 'success');
                }}
                onRequestCloseRegister={() => {
                  if (userRole !== 'admin') {
                    notify('Solo el Administrador puede realizar el corte y cierre de caja.', 'error');
                    return;
                  }
                  setShowCloseRegisterModal(true);
                }}
                viewportMode={viewportMode}
              />
            )}

            {activeTab === 'reportes' && (
              <ReportsView
                orders={orders}
                payments={payments}
                services={services}
                stats={stats}
                viewportMode={viewportMode}
              />
            )}

            {activeTab === 'configuracion' && (
              <SettingsView userRole={userRole} registerState={registerState} />
            )}
          </main>
        </div>

        {/* MODAL: DETALLE DE OPERACIÓN */}
        {selectedOrder && (
          <OperationDetailModal
            order={selectedOrder}
            services={services}
            employees={employees}
            total={getOrderTotal(selectedOrder)}
            onClose={() => setSelectedOrderId(null)}
            onAdvanceStatus={(targetStatus) => handleAdvanceStatus(selectedOrder.id, targetStatus)}
            onToggleEmployee={(empId) => handleToggleEmployeeOnOrder(selectedOrder.id, empId)}
            onAddService={(srvId) => handleAddServiceToOrder(selectedOrder.id, srvId)}
            onGoToCheckout={() => {
              const id = selectedOrder.id;
              setSelectedOrderId(null);
              setCheckoutOrderId(id);
              setActiveTab('caja');
            }}
          />
        )}

        {/* MODAL: EDITAR PRECIO DE SERVICIO (SOLO ADMIN) */}
        {editingService && (
          <EditServiceModal
            service={editingService}
            onClose={() => setEditingService(null)}
            onSave={handleSaveService}
          />
        )}

        {/* MODAL: NUEVO EMPLEADO (SOLO ADMIN) */}
        {showNewEmployeeModal && (
          <NewEmployeeModal
            onClose={() => setShowNewEmployeeModal(false)}
            onSave={handleAddEmployee}
          />
        )}

        {/* MODAL: CIERRE Y ARQUEO DE CAJA (SOLO ADMIN) */}
        {showCloseRegisterModal && (
          <CloseRegisterModal
            expectedCash={stats.expectedCashInDrawer}
            initialFloat={registerState.initialFloat}
            cashSales={stats.cashSales}
            transferSales={stats.transferSales}
            onClose={() => setShowCloseRegisterModal(false)}
            onConfirmClose={(countedCash, difference) => {
              setRegisterState((prev) => ({
                ...prev,
                isOpen: false,
                closedSummary: {
                  closedAt: getCurrentTime(),
                  expectedCash: stats.expectedCashInDrawer,
                  countedCash,
                  difference
                }
              }));
              setShowCloseRegisterModal(false);
              notify('Corte de caja realizado y caja cerrada.', 'success');
            }}
          />
        )}
      </div>
    </div>
  );
}

// ============================================================================
// A. PANTALLA: DASHBOARD PRINCIPAL
// ============================================================================
function DashboardView({
  stats,
  orders,
  services,
  employees,
  registerState,
  getOrderTotal,
  onSelectOrder,
  onAdvanceStatus,
  onGoToTab,
  onGoToCheckout,
  viewportMode
}) {
  // Vehículos activos que requieren atención operativa
  const attentionOrders = orders.filter((o) => o.status !== 'Entregado');

  // Actividad reciente consolidada
  const recentActivity = useMemo(() => {
    const allEvents = [];
    orders.forEach((ord) => {
      ord.history.forEach((h, idx) => {
        allEvents.push({
          id: `${ord.id}-${idx}`,
          folio: ord.folio,
          vehicle: `${ord.brand} ${ord.model}`,
          time: h.time,
          text: h.text,
          user: h.user
        });
      });
    });
    return allEvents.slice(-6).reverse();
  }, [orders]);

  return (
    <div className="space-y-6">
      {/* KPI CARDS SUPERIORES */}
      <div
        className={`grid gap-3.5 ${
          viewportMode === 'mobile'
            ? 'grid-cols-2'
            : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
        }`}
      >
        <KpiCard
          label="Registrados Hoy"
          value={stats.totalToday}
          sub="Vehículos totales"
          icon={Car}
          accent="text-[#101B2D] bg-slate-100"
        />
        <KpiCard
          label="En Espera"
          value={stats.waiting}
          sub="Sin asignar"
          icon={Clock}
          accent="text-[#F59E0B] bg-amber-50"
          highlight={stats.waiting > 0 ? 'border-amber-300' : ''}
        />
        <KpiCard
          label="En Proceso"
          value={stats.inProgress}
          sub="En bahía manual"
          icon={Droplets}
          accent="text-[#2563EB] bg-blue-50"
        />
        <KpiCard
          label="En Revisión"
          value={stats.inReview}
          sub="Control calidad"
          icon={Eye}
          accent="text-purple-600 bg-purple-50"
        />
        <KpiCard
          label="Terminados / Entreg."
          value={`${stats.finished} / ${stats.delivered}`}
          sub="Listos / Entregados"
          icon={CheckCircle2}
          accent="text-[#16A34A] bg-emerald-50"
        />
        <KpiCard
          label="Ingresos del Día"
          value={formatCurrency(stats.dailyRevenue)}
          sub={registerState.isOpen ? 'Caja Abierta' : 'Caja Cerrada'}
          icon={DollarSign}
          accent="text-emerald-700 bg-emerald-100"
        />
      </div>

      {/* SECCIÓN CENTRAL: OPERACIONES ACTIVAS + ACTIVIDAD RECIENTE */}
      <div
        className={`grid gap-6 ${
          viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'
        }`}
      >
        {/* OPERACIONES ACTIVAS (2/3) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[#101B2D] text-base">
                Operaciones Activas en Patio
              </h3>
              <p className="text-xs text-slate-500">
                Vehículos que requieren asignación, inspección o cobro inmediato
              </p>
            </div>
            <button
              onClick={() => onGoToTab('operaciones')}
              className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center gap-1 py-2 px-3 rounded-lg hover:bg-blue-50"
            >
              Ver tablero completo <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {attentionOrders.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-sm">
                No hay vehículos activos en este momento.
              </div>
            ) : (
              attentionOrders.map((order) => {
                const statusStyle = STATUS_CONFIG[order.status];
                const total = getOrderTotal(order);
                const assignedEmps = employees.filter((e) => order.employeeIds.includes(e.id));

                return (
                  <div
                    key={order.id}
                    className={`p-4 hover:bg-slate-50/80 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${statusStyle.border}`}
                  >
                    <div
                      onClick={() => onSelectOrder(order.id)}
                      className="cursor-pointer flex-1 min-w-0"
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#101B2D] text-white">
                          {order.folio}
                        </span>
                        <span className="font-bold text-slate-900 text-sm">
                          {order.brand} {order.model}
                        </span>
                        <span className="text-xs text-slate-500">
                          • {order.color} {order.plate ? `(${order.plate})` : ''}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${statusStyle.badge}`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" /> {order.createdAt}
                        </span>
                        <span>
                          {order.serviceIds
                            .map((id) => services.find((s) => s.id === id)?.name)
                            .filter(Boolean)
                            .join(' + ')}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {formatCurrency(total)}
                        </span>
                      </div>

                      {assignedEmps.length > 0 ? (
                        <div className="flex items-center gap-1.5 mt-2">
                          {assignedEmps.map((emp) => (
                            <span
                              key={emp.id}
                              className="inline-flex items-center gap-1 text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium"
                            >
                              <span
                                className={`w-4 h-4 rounded-full ${emp.color} text-white text-[9px] flex items-center justify-center font-bold`}
                              >
                                {emp.initials}
                              </span>
                              {emp.name}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-1.5 text-[11px] text-amber-700 font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> Sin lavador asignado
                        </div>
                      )}
                    </div>

                    {/* Acciones rápidas táctiles */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => onSelectOrder(order.id)}
                        className="px-3 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold min-h-[42px]"
                      >
                        Detalle
                      </button>

                      {order.status === 'Terminado' && order.paymentStatus !== 'Pagado' ? (
                        <button
                          onClick={() => onGoToCheckout(order.id)}
                          className="px-3.5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm min-h-[42px]"
                        >
                          <DollarSign className="w-4 h-4" /> Cobrar {formatCurrency(total)}
                        </button>
                      ) : (
                        statusStyle.next && (
                          <button
                            onClick={() => onAdvanceStatus(order.id, statusStyle.next)}
                            className="px-3.5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm min-h-[42px]"
                          >
                            {statusStyle.nextLabel} <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* COLUMNA DERECHA: ESTADO DE CAJA + ACTIVIDAD RECIENTE */}
        <div className="space-y-6">
          {/* Tarjeta Resumen Caja */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-[#101B2D] text-sm">Control de Caja</h3>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  registerState.isOpen
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {registerState.isOpen ? '● Caja Abierta' : '● Caja Cerrada'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="text-[11px] text-slate-500">Efectivo Esperado</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {formatCurrency(stats.expectedCashInDrawer)}
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="text-[11px] text-slate-500">Transferencias</div>
                <div className="text-base font-bold text-blue-600 mt-0.5">
                  {formatCurrency(stats.transferSales)}
                </div>
              </div>
            </div>
            <button
              onClick={() => onGoToTab('caja')}
              className="w-full py-2.5 rounded-xl bg-[#101B2D] hover:bg-slate-800 text-white text-xs font-semibold transition min-h-[44px]"
            >
              Ir a Caja y Cobros
            </button>
          </div>

          {/* Feed Actividad Reciente */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm">
            <h3 className="font-bold text-[#101B2D] text-sm mb-3 flex items-center gap-2">
              <History className="w-4 h-4 text-[#2563EB]" /> Actividad Reciente
            </h3>
            <div className="space-y-3.5">
              {recentActivity.map((act) => (
                <div key={act.id} className="flex gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span className="font-bold text-slate-700">
                        {act.folio} • {act.vehicle}
                      </span>
                      <span>{act.time}</span>
                    </div>
                    <p className="text-slate-600 mt-0.5 leading-snug">{act.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, sub, icon: Icon, accent, highlight = '' }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/90 p-4 shadow-sm flex flex-col justify-between ${highlight}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${accent}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div>
        <div className="text-xl font-extrabold text-[#101B2D] tracking-tight">{value}</div>
        <div className="text-[11px] text-slate-400 mt-0.5">{sub}</div>
      </div>
    </div>
  );
}

// ============================================================================
// B. PANTALLA: RECEPCIÓN RÁPIDA DE VEHÍCULOS (OPTIMIZADA PARA TABLET)
// ============================================================================
function ReceptionView({ services, onCreateOrder, viewportMode }) {
  const [plate, setPlate] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [color, setColor] = useState('Blanco');
  const [colorHex, setColorHex] = useState('#FFFFFF');
  const [vehicleType, setVehicleType] = useState('Sedán');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [observations, setObservations] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState(['srv-2']);
  const [photos, setPhotos] = useState(['Frente y cofre sin detalles']);
  const [formError, setFormError] = useState('');

  const toggleService = (id) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddMockPhoto = () => {
    const labels = [
      'Costado derecho OK',
      'Costado izquierdo OK',
      'Defensa trasera sin golpes',
      'Rines y llantas',
      'Interior tablero'
    ];
    const nextLabel = labels[photos.length % labels.length];
    setPhotos((prev) => [...prev, `${nextLabel} (${getCurrentTime()})`]);
  };

  const selectedServicesList = services.filter((s) => selectedServiceIds.includes(s.id));
  const total = selectedServicesList.reduce((acc, s) => acc + s.price, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!brand.trim() || !model.trim()) {
      setFormError('Por favor ingresa al menos la Marca y el Modelo del vehículo.');
      return;
    }
    if (selectedServiceIds.length === 0) {
      setFormError('Selecciona al menos un servicio de lavado.');
      return;
    }
    setFormError('');
    onCreateOrder({
      plate: plate.toUpperCase().trim(),
      brand: brand.trim(),
      model: model.trim(),
      color,
      colorHex,
      vehicleType,
      customerName: customerName.trim() || 'Cliente Mostrador',
      customerPhone: customerPhone.trim(),
      serviceIds: selectedServiceIds,
      observations: observations.trim() || 'Sin observaciones especiales.',
      photos
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid gap-6 ${
        viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
      }`}
    >
      {/* COLUMNA IZQUIERDA: FORMULARIO TÁCTIL Y TARJETAS DE SERVICIO */}
      <div className="lg:col-span-8 space-y-5">
        {formError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-center gap-2">
            <AlertCircle className="w-5 h-5 shrink-0" /> {formError}
          </div>
        )}

        {/* PASO 1: SELECCIÓN VISUAL DE SERVICIOS (PRIORIDAD EN RECEPCIÓN) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3.5">
            <div>
              <h3 className="font-bold text-[#101B2D] text-base">
                1. Servicios Solicitados
              </h3>
              <p className="text-xs text-slate-500">
                Toca las tarjetas para agregar o quitar servicios
              </p>
            </div>
            <span className="text-xs font-semibold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-lg">
              {selectedServiceIds.length} seleccionados
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {services.map((srv) => {
              const isSelected = selectedServiceIds.includes(srv.id);
              return (
                <button
                  type="button"
                  key={srv.id}
                  onClick={() => toggleService(srv.id)}
                  className={`text-left p-4 rounded-xl border-2 transition-all flex flex-col justify-between min-h-[108px] ${
                    isSelected
                      ? 'border-[#2563EB] bg-blue-50/60 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-sm text-[#101B2D] leading-snug">
                      {srv.name}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#2563EB] text-white'
                          : 'border-2 border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-200/70">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {srv.duration}
                    </span>
                    <span className="font-extrabold text-base text-[#2563EB]">
                      {formatCurrency(srv.price)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* PASO 2: DATOS DEL VEHÍCULO */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-[#101B2D] text-base">2. Datos del Vehículo</h3>

          {/* Tipo de vehículo (Pills táctiles) */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">
              Tipo de Vehículo
            </label>
            <div className="flex flex-wrap gap-2">
              {VEHICLE_TYPES.map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setVehicleType(type)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition min-h-[42px] ${
                    vehicleType === type
                      ? 'bg-[#101B2D] text-white border-[#101B2D]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Selección rápida de Marca */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">
              Marca Rápida
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {BRAND_QUICK_LIST.map((b) => (
                <button
                  type="button"
                  key={b}
                  onClick={() => setBrand(b)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    brand === b
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Marca *
              </label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="Ej. Nissan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none min-h-[46px]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Modelo *
              </label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="Ej. Sentra / CR-V"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none min-h-[46px]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Placas <span className="text-slate-400 font-normal">(Opcional)</span>
              </label>
              <input
                type="text"
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
                placeholder="Ej. GTO-123-A"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm uppercase font-mono focus:ring-2 focus:ring-blue-500 outline-none min-h-[46px]"
              />
            </div>
          </div>

          {/* Selector de Color Visual */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Color del Vehículo: <span className="text-[#2563EB]">{color}</span>
            </label>
            <div className="flex flex-wrap items-center gap-2.5">
              {COLOR_SWATCHES.map((swatch) => (
                <button
                  type="button"
                  key={swatch.name}
                  onClick={() => {
                    setColor(swatch.name);
                    setColorHex(swatch.hex);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition min-h-[42px] ${
                    color === swatch.name
                      ? 'border-[#2563EB] bg-blue-50 text-blue-900 font-bold'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border ${swatch.border}`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                  {swatch.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PASO 3: CLIENTE, OBSERVACIONES Y FOTOS DE INSPECCIÓN */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-[#101B2D] text-base">
            3. Cliente y Evidencia de Recepción
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nombre del Cliente <span className="text-slate-400 font-normal">(Opcional)</span>
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej. Carlos Mendoza"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500 min-h-[46px]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Teléfono / WhatsApp <span className="text-slate-400 font-normal">(Opcional)</span>
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Ej. 477 123 4567"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500 min-h-[46px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Observaciones / Detalles previos del vehículo
            </label>
            <textarea
              rows={2}
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              placeholder="Ej. Rayón en puerta trasera derecha, objetos de valor en guantera..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Captura Rápida de Fotos */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-slate-700">
                Fotografías del Estado del Vehículo ({photos.length})
              </label>
              <button
                type="button"
                onClick={handleAddMockPhoto}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold min-h-[40px]"
              >
                <Camera className="w-4 h-4 text-[#2563EB]" /> Tomar / Adjuntar Foto
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs text-slate-700"
                >
                  <Camera className="w-3.5 h-3.5 text-blue-600" />
                  <span>{photo}</span>
                  <button
                    type="button"
                    onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== index))}
                    className="text-slate-400 hover:text-red-600 ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* COLUMNA DERECHA: RESUMEN DE ORDEN STICKY + CTA PRINCIPAL */}
      <div className="lg:col-span-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm sticky top-0 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              Nueva Orden de Servicio
            </span>
            <h3 className="text-lg font-extrabold text-[#101B2D] mt-0.5">
              Resumen de Recepción
            </h3>
          </div>

          {/* Vista previa del vehículo */}
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80">
            <div className="text-xs text-slate-500">Vehículo</div>
            <div className="font-bold text-slate-900 text-sm mt-0.5">
              {brand || model ? `${brand} ${model}` : 'Sin especificar aún'}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 mt-1">
              <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-medium">
                {vehicleType}
              </span>
              <span>• Color {color}</span>
              {plate && <span className="font-mono font-bold">• {plate.toUpperCase()}</span>}
            </div>
          </div>

          {/* Lista de servicios seleccionados */}
          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2">
              Servicios ({selectedServicesList.length})
            </div>
            {selectedServicesList.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-2">
                Ningún servicio seleccionado
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedServicesList.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100"
                  >
                    <div>
                      <div className="font-semibold text-slate-800">{srv.name}</div>
                      <div className="text-[11px] text-slate-400">{srv.duration}</div>
                    </div>
                    <span className="font-bold text-slate-900">
                      {formatCurrency(srv.price)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Total Calculado */}
          <div className="bg-[#101B2D] text-white rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-300">Total Estimado</div>
              <div className="text-[11px] text-slate-400">Pago al finalizar</div>
            </div>
            <div className="text-2xl font-extrabold tracking-tight">
              {formatCurrency(total)}
            </div>
          </div>

          {/* Botón Táctil Gigante */}
          <button
            type="submit"
            className="w-full py-4 px-5 rounded-xl bg-[#2563EB] hover:bg-blue-700 active:scale-[0.99] text-white font-bold text-base shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 transition min-h-[54px]"
          >
            <CheckCircle2 className="w-5 h-5" /> Registrar Vehículo
          </button>
        </div>
      </div>
    </form>
  );
}

// ============================================================================
// C. PANTALLA: COLA DE VEHÍCULOS / OPERACIONES
// ============================================================================
function OperationsBoardView({
  orders,
  services,
  employees,
  getOrderTotal,
  onSelectOrder,
  onAdvanceStatus,
  viewportMode
}) {
  const [filterStatus, setFilterStatus] = useState('Activos');
  const [searchTerm, setSearchTerm] = useState('');

  const columns = ['En espera', 'En proceso', 'En revisión', 'Terminado'];

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.folio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (o.plate && o.plate.toLowerCase().includes(searchTerm.toLowerCase()));

    if (!matchesSearch) return false;
    if (filterStatus === 'Activos') return o.status !== 'Entregado';
    if (filterStatus === 'Entregados') return o.status === 'Entregado';
    return o.status === filterStatus;
  });

  return (
    <div className="space-y-5">
      {/* Barra de Filtros y Búsqueda */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {['Activos', 'En espera', 'En proceso', 'En revisión', 'Terminado', 'Entregados'].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setFilterStatus(tab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition min-h-[40px] ${
                  filterStatus === tab
                    ? 'bg-[#101B2D] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        <div className="relative flex-1 min-w-[210px] max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar folio, placa o auto..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 outline-none min-h-[40px]"
          />
        </div>
      </div>

      {/* Vista Kanban por Columnas si está en 'Activos' y no es móvil */}
      {filterStatus === 'Activos' && viewportMode !== 'mobile' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {columns.map((colStatus) => {
            const colOrders = filteredOrders.filter((o) => o.status === colStatus);
            const cfg = STATUS_CONFIG[colStatus];
            return (
              <div
                key={colStatus}
                className="bg-slate-200/60 rounded-2xl p-3 border border-slate-200/80 space-y-3"
              >
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                      {colStatus}
                    </h4>
                  </div>
                  <span className="text-xs font-extrabold bg-white text-slate-700 px-2 py-0.5 rounded-full border border-slate-200">
                    {colOrders.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colOrders.length === 0 ? (
                    <div className="bg-white/60 border border-dashed border-slate-300 rounded-xl p-6 text-center text-xs text-slate-400">
                      Sin vehículos en esta etapa
                    </div>
                  ) : (
                    colOrders.map((order) => (
                      <OrderCard
                        key={order.id}
                        order={order}
                        services={services}
                        employees={employees}
                        total={getOrderTotal(order)}
                        onSelect={() => onSelectOrder(order.id)}
                        onAdvanceStatus={onAdvanceStatus}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Vista Lista/Grid Filtrada */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOrders.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl p-10 text-center text-slate-400 text-sm border border-slate-200">
              No se encontraron operaciones con ese filtro.
            </div>
          ) : (
            filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                services={services}
                employees={employees}
                total={getOrderTotal(order)}
                onSelect={() => onSelectOrder(order.id)}
                onAdvanceStatus={onAdvanceStatus}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

function OrderCard({ order, services, employees, total, onSelect, onAdvanceStatus }) {
  const cfg = STATUS_CONFIG[order.status];
  const assignedEmps = employees.filter((e) => order.employeeIds.includes(e.id));

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between ${cfg.border}`}
    >
      <div onClick={onSelect} className="cursor-pointer space-y-2.5">
        {/* Cabecera Folio + Estado de Pago */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-[#101B2D] text-white">
            {order.folio}
          </span>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
              order.paymentStatus === 'Pagado'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {order.paymentStatus === 'Pagado' ? 'Pagado' : 'Pendiente Cobro'}
          </span>
        </div>

        {/* Vehículo y Hora */}
        <div>
          <div className="font-bold text-slate-900 text-sm leading-tight">
            {order.brand} {order.model}
          </div>
          <div className="text-xs text-slate-500 mt-0.5 flex items-center justify-between">
            <span>
              {order.color} {order.plate ? `• ${order.plate}` : ''}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3 h-3" /> {order.createdAt}
            </span>
          </div>
        </div>

        {/* Servicios solicitados */}
        <div className="flex flex-wrap gap-1 pt-1">
          {order.serviceIds.map((id) => {
            const s = services.find((srv) => srv.id === id);
            if (!s) return null;
            return (
              <span
                key={id}
                className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium"
              >
                {s.name}
              </span>
            );
          })}
        </div>

        {/* Empleados asignados */}
        <div className="pt-1">
          {assignedEmps.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {assignedEmps.map((emp) => (
                <span
                  key={emp.id}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-600 font-medium"
                >
                  <span
                    className={`w-4 h-4 rounded-full ${emp.color} text-white text-[9px] flex items-center justify-center font-bold`}
                  >
                    {emp.initials}
                  </span>
                  {emp.name.split(' ')[0]}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-[11px] text-amber-600 font-medium">
              Sin lavador asignado
            </span>
          )}
        </div>
      </div>

      {/* Pie de tarjeta: Total + Botón de siguiente paso */}
      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="font-extrabold text-sm text-[#101B2D]">{formatCurrency(total)}</span>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onSelect}
            className="px-2.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 min-h-[36px]"
          >
            Abrir
          </button>
          {cfg.next && (
            <button
              onClick={() => onAdvanceStatus(order.id, cfg.next)}
              className={`px-2.5 py-2 rounded-lg text-white text-xs font-semibold min-h-[36px] ${
                order.status === 'Terminado'
                  ? 'bg-[#16A34A] hover:bg-emerald-700'
                  : 'bg-[#2563EB] hover:bg-blue-700'
              }`}
            >
              {cfg.nextLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// D. MODAL: DETALLE DE OPERACIÓN (ASIGNACIÓN, SERVICIOS EXTRA, FLUJO)
// ============================================================================
function OperationDetailModal({
  order,
  services,
  employees,
  total,
  onClose,
  onAdvanceStatus,
  onToggleEmployee,
  onAddService,
  onGoToCheckout
}) {
  const [selectedExtraService, setSelectedExtraService] = useState('');
  const cfg = STATUS_CONFIG[order.status];
  const availableExtraServices = services.filter(
    (s) => s.active && !order.serviceIds.includes(s.id)
  );

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header Modal */}
        <div className="px-6 py-4 bg-[#101B2D] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-[#2563EB]">
              {order.folio}
            </span>
            <div>
              <h3 className="font-bold text-base leading-tight">
                {order.brand} {order.model} • {order.color}
              </h3>
              <p className="text-xs text-slate-300">
                {order.vehicleType} {order.plate ? `• Placas: ${order.plate}` : ''} • Recibido{' '}
                {order.createdAt}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenido Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Barra de Estado y Pago */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3">
              <div>
                <div className="text-[11px] text-slate-500 uppercase font-semibold">
                  Estado Operativo
                </div>
                <span
                  className={`inline-block mt-1 text-xs font-bold px-3 py-1 rounded-full border ${cfg.badge}`}
                >
                  {order.status}
                </span>
              </div>
              <div className="pl-3 border-l border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase font-semibold">
                  Estado de Pago
                </div>
                <span
                  className={`inline-block mt-1 text-xs font-bold px-3 py-1 rounded-full ${
                    order.paymentStatus === 'Pagado'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {order.paymentStatus === 'Pagado'
                    ? `Pagado (${order.paymentMethod})`
                    : 'Pendiente de Pago'}
                </span>
              </div>
            </div>

            {/* Selector directo de flujo */}
            {order.status !== 'Entregado' && (
              <div className="flex flex-wrap items-center gap-2">
                {order.paymentStatus !== 'Pagado' && (
                  <button
                    onClick={onGoToCheckout}
                    className="px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 min-h-[42px]"
                  >
                    <DollarSign className="w-4 h-4" /> Ir a Cobrar ({formatCurrency(total)})
                  </button>
                )}
                {cfg.next && (
                  <button
                    onClick={() => onAdvanceStatus(cfg.next)}
                    className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 min-h-[42px]"
                  >
                    {cfg.nextLabel} <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Servicios Contratados + Agregar Adicional */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-[#101B2D]">Servicios Contratados</h4>
              <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
                {order.serviceIds.map((id) => {
                  const s = services.find((srv) => srv.id === id);
                  if (!s) return null;
                  return (
                    <div key={id} className="p-3 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-slate-800">{s.name}</div>
                        <div className="text-slate-400">{s.duration}</div>
                      </div>
                      <span className="font-bold text-slate-900">
                        {formatCurrency(s.price)}
                      </span>
                    </div>
                  );
                })}
                <div className="p-3 bg-slate-50 flex items-center justify-between font-extrabold text-sm text-[#101B2D]">
                  <span>Total Operación</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>

              {/* Agregar servicio adicional si no ha sido entregado */}
              {order.status !== 'Entregado' && availableExtraServices.length > 0 && (
                <div className="flex gap-2 pt-1">
                  <select
                    value={selectedExtraService}
                    onChange={(e) => setSelectedExtraService(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white min-h-[42px]"
                  >
                    <option value="">+ Agregar servicio adicional...</option>
                    {availableExtraServices.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({formatCurrency(s.price)})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    disabled={!selectedExtraService}
                    onClick={() => {
                      if (selectedExtraService) {
                        onAddService(selectedExtraService);
                        setSelectedExtraService('');
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#101B2D] disabled:opacity-40 text-white text-xs font-bold min-h-[42px]"
                  >
                    Agregar
                  </button>
                </div>
              )}
            </div>

            {/* Asignación de Empleados */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-[#101B2D]">
                Empleados Asignados (Toca para asignar/quitar)
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {employees.map((emp) => {
                  const isAssigned = order.employeeIds.includes(emp.id);
                  return (
                    <button
                      type="button"
                      key={emp.id}
                      disabled={order.status === 'Entregado'}
                      onClick={() => onToggleEmployee(emp.id)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between transition min-h-[48px] ${
                        isAssigned
                          ? 'border-[#2563EB] bg-blue-50/70'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-8 h-8 rounded-full ${emp.color} text-white text-xs font-bold flex items-center justify-center`}
                        >
                          {emp.initials}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-slate-900">{emp.name}</div>
                          <div className="text-[11px] text-slate-500">{emp.role}</div>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                          isAssigned
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isAssigned ? 'Asignado ✓' : 'Asignar'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Observaciones, Cliente y Fotos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-3.5 text-xs">
              <div className="font-bold text-amber-900 mb-1">Observaciones y Cliente</div>
              <p className="text-slate-700 mb-2">{order.observations}</p>
              <div className="text-slate-600 font-medium">
                Cliente: {order.customerName}{' '}
                {order.customerPhone ? `• Tel: ${order.customerPhone}` : ''}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs">
              <div className="font-bold text-slate-800 mb-1.5">
                Evidencia Fotográfica ({order.photos.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {order.photos.map((p, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-[11px]"
                  >
                    <Camera className="w-3 h-3 text-blue-600" /> {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Historial de Actividad */}
          <div>
            <h4 className="font-bold text-sm text-[#101B2D] mb-2">Historial de Actividad</h4>
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 space-y-2">
              {order.history.map((item, idx) => (
                <div key={idx} className="flex items-start justify-between text-xs gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-slate-500">
                      {item.time}
                    </span>
                    <span className="text-slate-800">{item.text}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">{item.user}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// E. PANTALLA: GESTIÓN DE EMPLEADOS
// ============================================================================
function EmployeesView({
  employees,
  orders,
  userRole,
  onToggleAvailability,
  onSelectOrder,
  onOpenNewModal,
  viewportMode
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
        <div>
          <h3 className="font-bold text-[#101B2D] text-base">Equipo de Lavado Manual</h3>
          <p className="text-xs text-slate-500">
            Control de carga de trabajo en tiempo real y disponibilidad de personal
          </p>
        </div>
        {userRole === 'admin' && (
          <button
            onClick={onOpenNewModal}
            className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 min-h-[44px]"
          >
            <Plus className="w-4 h-4" /> Nuevo Empleado
          </button>
        )}
      </div>

      <div
        className={`grid gap-4 ${
          viewportMode === 'mobile'
            ? 'grid-cols-1'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {employees.map((emp) => {
          const activeAssignedOrders = orders.filter(
            (o) => o.status !== 'Entregado' && o.employeeIds.includes(emp.id)
          );
          const isBusy = activeAssignedOrders.length > 0;

          return (
            <div
              key={emp.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl ${emp.color} text-white font-extrabold text-base flex items-center justify-center shadow-sm`}
                    >
                      {emp.initials}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{emp.name}</h4>
                      <p className="text-xs text-slate-500">{emp.role}</p>
                    </div>
                  </div>
                </div>

                {/* Badge Estado Disponible / Ocupado */}
                <div className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-100 mb-3">
                  <span className="text-xs text-slate-600 font-medium">Estado actual</span>
                  {!emp.available ? (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700">
                      En descanso
                    </span>
                  ) : isBusy ? (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      ● Ocupado ({activeAssignedOrders.length})
                    </span>
                  ) : (
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      ● Disponible
                    </span>
                  )}
                </div>

                {/* Vehículos asignados actualmente */}
                <div>
                  <div className="text-[11px] font-bold uppercase text-slate-400 mb-1.5">
                    Vehículos Asignados ({activeAssignedOrders.length})
                  </div>
                  {activeAssignedOrders.length === 0 ? (
                    <p className="text-xs text-slate-400 italic py-2">
                      Sin vehículos en bahía
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      {activeAssignedOrders.map((ord) => (
                        <button
                          key={ord.id}
                          onClick={() => onSelectOrder(ord.id)}
                          className="w-full text-left p-2 rounded-lg bg-blue-50/70 hover:bg-blue-100/80 border border-blue-200/70 text-xs flex items-center justify-between"
                        >
                          <span className="font-bold text-blue-950">
                            {ord.folio} • {ord.brand} {ord.model}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-blue-600" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">
                  Hoy: <strong className="text-slate-800">{emp.completedToday} autos</strong>
                </span>
                <button
                  onClick={() => onToggleAvailability(emp.id)}
                  className="text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 min-h-[38px]"
                >
                  {emp.available ? 'Marcar Descanso' : 'Activar Turno'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// F. PANTALLA: CATÁLOGO DE SERVICIOS (EDICIÓN RESTRINGIDA A ADMINISTRADOR)
// ============================================================================
function ServicesCatalogView({
  services,
  userRole,
  onToggleActive,
  onEditService,
  viewportMode
}) {
  return (
    <div className="space-y-5">
      {/* Banner de Control de Permisos */}
      <div
        className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
          userRole === 'admin'
            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
            : 'bg-amber-50 border-amber-200 text-amber-900'
        }`}
      >
        <div className="flex items-center gap-2.5 text-xs font-medium">
          {userRole === 'admin' ? (
            <>
              <Unlock className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong>Modo Administrador activo:</strong> Puedes modificar precios, tiempos y
                disponibilidad de los servicios.
              </span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                <strong>Vista de solo lectura (Operador):</strong> La edición de tarifas está
                bloqueada. Cambia al rol <em>Administrador</em> en la barra superior para editar.
              </span>
            </>
          )}
        </div>
      </div>

      <div
        className={`grid gap-4 ${
          viewportMode === 'mobile'
            ? 'grid-cols-1'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {services.map((srv) => (
          <div
            key={srv.id}
            className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between transition ${
              srv.active ? 'border-slate-200' : 'border-slate-200 opacity-65 bg-slate-50'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="font-bold text-base text-[#101B2D]">{srv.name}</h4>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    srv.active
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {srv.active ? 'Activo' : 'Inactivo'}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{srv.description}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Duración est. {srv.duration}
                </span>
                <span className="text-xl font-extrabold text-[#2563EB]">
                  {formatCurrency(srv.price)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onEditService(srv)}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 min-h-[42px] transition ${
                    userRole === 'admin'
                      ? 'bg-[#101B2D] hover:bg-slate-800 text-white'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {userRole !== 'admin' && <Lock className="w-3.5 h-3.5" />}
                  Editar Precio
                </button>
                <button
                  onClick={() => onToggleActive(srv.id)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-semibold min-h-[42px] ${
                    userRole === 'admin'
                      ? 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      : 'border-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {srv.active ? 'Desactivar' : 'Activar'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// G. PANTALLA: CAJA Y COBROS (EFECTIVO, TRANSFERENCIA, PAGO MIXTO Y CORTE)
// ============================================================================
function CashRegisterView({
  orders,
  services,
  payments,
  stats,
  registerState,
  userRole,
  preselectedOrderId,
  getOrderTotal,
  onProcessPayment,
  onOpenRegister,
  onRequestCloseRegister,
  viewportMode
}) {
  const pendingOrders = orders.filter((o) => o.paymentStatus === 'Pendiente');
  const [selectedId, setSelectedId] = useState(
    preselectedOrderId || (pendingOrders[0] ? pendingOrders[0].id : '')
  );

  // Actualizar selección si viene redirigido desde Operaciones/Detalle
  React.useEffect(() => {
    if (preselectedOrderId) {
      setSelectedId(preselectedOrderId);
    }
  }, [preselectedOrderId]);

  const activeOrder =
    pendingOrders.find((o) => o.id === selectedId) || pendingOrders[0] || null;
  const orderTotal = activeOrder ? getOrderTotal(activeOrder) : 0;

  const [paymentMethod, setPaymentMethod] = useState('Efectivo'); // 'Efectivo' | 'Transferencia' | 'Mixto'
  const [cashReceived, setCashReceived] = useState('');
  const [mixCash, setMixCash] = useState('');
  const [mixTransfer, setMixTransfer] = useState('');
  const [reference, setReference] = useState('');
  const [openingFloatInput, setOpeningFloatInput] = useState('1500');

  // Cálculos dinámicos de cobro
  const changeDue =
    paymentMethod === 'Efectivo' && Number(cashReceived) > orderTotal
      ? Number(cashReceived) - orderTotal
      : 0;

  const mixSum = (Number(mixCash) || 0) + (Number(mixTransfer) || 0);
  const mixRemaining = Math.max(0, orderTotal - mixSum);

  const canConfirmPayment = () => {
    if (!activeOrder || !registerState.isOpen) return false;
    if (paymentMethod === 'Efectivo') {
      return cashReceived === '' || Number(cashReceived) >= orderTotal;
    }
    if (paymentMethod === 'Transferencia') {
      return true;
    }
    if (paymentMethod === 'Mixto') {
      return Math.abs(mixSum - orderTotal) < 0.01;
    }
    return false;
  };

  const handleConfirm = () => {
    if (!activeOrder) return;
    if (paymentMethod === 'Efectivo') {
      onProcessPayment({
        orderId: activeOrder.id,
        method: 'Efectivo',
        cashAmount: orderTotal,
        transferAmount: 0,
        reference: '-'
      });
    } else if (paymentMethod === 'Transferencia') {
      onProcessPayment({
        orderId: activeOrder.id,
        method: 'Transferencia',
        cashAmount: 0,
        transferAmount: orderTotal,
        reference: reference.trim() || 'SPEI-OK'
      });
    } else {
      onProcessPayment({
        orderId: activeOrder.id,
        method: 'Mixto',
        cashAmount: Number(mixCash) || 0,
        transferAmount: Number(mixTransfer) || 0,
        reference: reference.trim() || 'MIXTO-SPEI'
      });
    }
    setCashReceived('');
    setMixCash('');
    setMixTransfer('');
    setReference('');
  };

  return (
    <div className="space-y-6">
      {/* BARRA SUPERIOR: ESTADO DE CAJA Y APERTURA/CIERRE */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <div className="text-xs text-slate-500">Estado de Caja</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  registerState.isOpen ? 'bg-[#16A34A]' : 'bg-[#DC2626]'
                }`}
              />
              <span className="font-extrabold text-base text-[#101B2D]">
                {registerState.isOpen
                  ? `Abierta (Desde ${registerState.openedAt})`
                  : 'Caja Cerrada'}
              </span>
            </div>
          </div>

          <div className="border-l border-slate-200 pl-5">
            <div className="text-xs text-slate-500">Fondo Inicial</div>
            <div className="font-bold text-sm text-slate-800">
              {formatCurrency(registerState.initialFloat)}
            </div>
          </div>

          <div className="border-l border-slate-200 pl-5">
            <div className="text-xs text-slate-500">Efectivo Esperado</div>
            <div className="font-extrabold text-base text-[#16A34A]">
              {formatCurrency(stats.expectedCashInDrawer)}
            </div>
          </div>

          <div className="border-l border-slate-200 pl-5">
            <div className="text-xs text-slate-500">Transferencias Hoy</div>
            <div className="font-extrabold text-base text-[#2563EB]">
              {formatCurrency(stats.transferSales)}
            </div>
          </div>
        </div>

        <div>
          {registerState.isOpen ? (
            <button
              onClick={onRequestCloseRegister}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 min-h-[44px] ${
                userRole === 'admin'
                  ? 'bg-[#DC2626] hover:bg-red-700 text-white'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {userRole !== 'admin' && <Lock className="w-3.5 h-3.5" />}
              Realizar Corte y Cerrar Caja
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={openingFloatInput}
                onChange={(e) => setOpeningFloatInput(e.target.value)}
                className="w-28 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold min-h-[44px]"
                placeholder="Fondo $"
              />
              <button
                onClick={() => onOpenRegister(openingFloatInput)}
                className="px-4 py-2.5 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-bold min-h-[44px]"
              >
                Abrir Caja
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Resultado del último cierre si la caja fue cerrada */}
      {!registerState.isOpen && registerState.closedSummary && (
        <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-blue-400 font-bold uppercase">
              Resumen de Último Corte ({registerState.closedSummary.closedAt})
            </div>
            <div className="text-sm mt-1">
              Esperado:{' '}
              <strong>{formatCurrency(registerState.closedSummary.expectedCash)}</strong> •
              Contado: <strong>{formatCurrency(registerState.closedSummary.countedCash)}</strong>
            </div>
          </div>
          <div
            className={`px-4 py-2 rounded-xl font-extrabold text-sm ${
              registerState.closedSummary.difference === 0
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-red-500/20 text-red-300'
            }`}
          >
            Diferencia: {formatCurrency(registerState.closedSummary.difference)}
          </div>
        </div>
      )}

      {/* TERMINAL DE COBRO: PENDIENTES + MÉTODOS DE PAGO */}
      <div
        className={`grid gap-6 ${
          viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        {/* IZQUIERDA: ÓRDENES PENDIENTES DE COBRO */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#101B2D] text-base">
              Cuentas Pendientes ({pendingOrders.length})
            </h3>
          </div>

          {pendingOrders.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl">
              Todas las órdenes registradas están cobradas.
            </div>
          ) : (
            <div className="space-y-2.5">
              {pendingOrders.map((ord) => {
                const isSelected = activeOrder?.id === ord.id;
                const tot = getOrderTotal(ord);
                return (
                  <button
                    key={ord.id}
                    onClick={() => setSelectedId(ord.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition flex items-center justify-between ${
                      isSelected
                        ? 'border-[#2563EB] bg-blue-50/60'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#101B2D] text-white">
                          {ord.folio}
                        </span>
                        <span className="font-bold text-sm text-slate-900">
                          {ord.brand} {ord.model}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Estado: <strong className="text-slate-700">{ord.status}</strong> •{' '}
                        {ord.color}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-base text-[#101B2D]">
                        {formatCurrency(tot)}
                      </div>
                      <span className="text-[11px] text-amber-700 font-semibold">
                        Por cobrar
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* DERECHA: PROCESADOR DE PAGO */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          {!activeOrder ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 py-12 text-sm">
              Selecciona una orden pendiente para registrar el pago.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-[#2563EB]">
                    Cobro de Orden {activeOrder.folio}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#101B2D]">
                    {activeOrder.brand} {activeOrder.model} ({activeOrder.color})
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">Total a Pagar</div>
                  <div className="text-2xl font-extrabold text-[#101B2D]">
                    {formatCurrency(orderTotal)}
                  </div>
                </div>
              </div>

              {/* Desglose rápido */}
              <div className="bg-slate-50 rounded-xl p-3 space-y-1.5 border border-slate-100">
                {activeOrder.serviceIds.map((id) => {
                  const s = services.find((srv) => srv.id === id);
                  if (!s) return null;
                  return (
                    <div key={id} className="flex justify-between text-xs text-slate-600">
                      <span>{s.name}</span>
                      <span className="font-semibold text-slate-800">
                        {formatCurrency(s.price)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Selector de Método de Pago */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Método de Pago
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'Efectivo', label: 'Efectivo', icon: Banknote },
                    { id: 'Transferencia', label: 'Transferencia', icon: CreditCard },
                    { id: 'Mixto', label: 'Pago Mixto', icon: Wallet }
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`p-3.5 rounded-xl border-2 flex flex-col items-center justify-center gap-1.5 text-xs font-bold transition min-h-[68px] ${
                          active
                            ? 'border-[#2563EB] bg-blue-50 text-[#2563EB]'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Formulario dinámico según método */}
              {paymentMethod === 'Efectivo' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Efectivo Recibido (MXN)
                    </label>
                    <input
                      type="number"
                      value={cashReceived}
                      onChange={(e) => setCashReceived(e.target.value)}
                      placeholder={orderTotal.toString()}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base font-bold bg-white min-h-[48px]"
                    />
                  </div>
                  <div className="flex flex-col justify-center bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                    <span className="text-xs text-slate-500">Cambio a devolver</span>
                    <span className="text-xl font-extrabold text-[#16A34A]">
                      {formatCurrency(changeDue)}
                    </span>
                  </div>
                </div>
              )}

              {paymentMethod === 'Transferencia' && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Folio / Referencia de Transferencia (Opcional)
                    </label>
                    <input
                      type="text"
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder="Ej. SPEI-994021"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white min-h-[46px]"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'Mixto' && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Monto en Efectivo ($)
                      </label>
                      <input
                        type="number"
                        value={mixCash}
                        onChange={(e) => setMixCash(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white min-h-[46px]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Monto en Transferencia ($)
                      </label>
                      <input
                        type="number"
                        value={mixTransfer}
                        onChange={(e) => setMixTransfer(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white min-h-[46px]"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
                    <span className="text-slate-600 font-medium">
                      Suma capturada: <strong>{formatCurrency(mixSum)}</strong>
                    </span>
                    <span
                      className={`font-extrabold ${
                        mixRemaining === 0 ? 'text-[#16A34A]' : 'text-[#DC2626]'
                      }`}
                    >
                      Total restante: {formatCurrency(mixRemaining)}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="button"
                disabled={!canConfirmPayment()}
                onClick={handleConfirm}
                className="w-full py-4 rounded-xl bg-[#16A34A] hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-base shadow-md flex items-center justify-center gap-2 transition min-h-[54px]"
              >
                <CheckCircle2 className="w-5 h-5" /> Confirmar Cobro de{' '}
                {formatCurrency(orderTotal)}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* TABLA DE PAGOS REGISTRADOS HOY */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="font-bold text-[#101B2D] text-sm">Pagos Registrados Hoy</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <th className="py-3 px-4 font-bold">Hora</th>
                <th className="py-3 px-4 font-bold">Folio</th>
                <th className="py-3 px-4 font-bold">Vehículo</th>
                <th className="py-3 px-4 font-bold">Método</th>
                <th className="py-3 px-4 font-bold">Referencia</th>
                <th className="py-3 px-4 font-bold text-right">Monto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 text-slate-500">{p.time}</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#101B2D]">{p.folio}</td>
                  <td className="py-3 px-4 font-medium text-slate-800">{p.vehicle}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full font-semibold bg-blue-50 text-blue-700">
                      {p.method}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-500">{p.reference}</td>
                  <td className="py-3 px-4 text-right font-extrabold text-slate-900">
                    {formatCurrency(p.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// H. PANTALLA: REPORTES Y MÉTRICAS DE NEGOCIO
// ============================================================================
function ReportsView({ orders, payments, services, stats, viewportMode }) {
  const avgTicket =
    payments.length > 0 ? stats.dailyRevenue / payments.length : 0;

  // Datos semanales simulados + hoy en tiempo real
  const weeklyData = [
    { day: 'Lun', amount: 2450, cars: 12 },
    { day: 'Mar', amount: 2890, cars: 14 },
    { day: 'Mié', amount: 2150, cars: 11 },
    { day: 'Jue', amount: 3120, cars: 15 },
    { day: 'Vie', amount: 3850, cars: 18 },
    { day: 'Sáb', amount: 4620, cars: 21 },
    { day: 'Hoy', amount: Math.max(stats.dailyRevenue, 560), cars: orders.length }
  ];
  const maxWeekly = Math.max(...weeklyData.map((d) => d.amount));

  // Servicios más vendidos
  const serviceStats = services
    .map((srv) => {
      const count = orders.filter((o) => o.serviceIds.includes(srv.id)).length;
      return { ...srv, count, revenue: count * srv.price };
    })
    .sort((a, b) => b.count - a.count);

  const maxSrvCount = Math.max(...serviceStats.map((s) => s.count), 1);

  const totalPayAmount = stats.cashSales + stats.transferSales || 1;
  const cashPct = Math.round((stats.cashSales / totalPayAmount) * 100);
  const transferPct = 100 - cashPct;

  return (
    <div className="space-y-6">
      {/* KPIs Financieros */}
      <div
        className={`grid gap-4 ${
          viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-2 lg:grid-cols-4'
        }`}
      >
        <KpiCard
          label="Ingresos Hoy"
          value={formatCurrency(stats.dailyRevenue)}
          sub={`${payments.length} órdenes cobradas`}
          icon={DollarSign}
          accent="text-emerald-700 bg-emerald-100"
        />
        <KpiCard
          label="Ingresos Semana"
          value={formatCurrency(19080 + stats.dailyRevenue)}
          sub="+12.4% vs semana anterior"
          icon={TrendingUp}
          accent="text-blue-700 bg-blue-100"
        />
        <KpiCard
          label="Ingresos Mensuales"
          value={formatCurrency(78450 + stats.dailyRevenue)}
          sub="Meta mensual: $90,000"
          icon={BarChart3}
          accent="text-indigo-700 bg-indigo-100"
        />
        <KpiCard
          label="Ticket Promedio"
          value={formatCurrency(avgTicket)}
          sub={`${orders.length} vehículos hoy`}
          icon={Receipt}
          accent="text-amber-700 bg-amber-100"
        />
      </div>

      {/* Gráficos */}
      <div
        className={`grid gap-6 ${
          viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        {/* Gráfico de Barras Ingresos Semanales */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-[#101B2D] text-base">
                Ingresos Semanales (MXN)
              </h3>
              <p className="text-xs text-slate-500">
                Comparativa diaria de facturación en patio
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
              Promedio 15 autos/día
            </span>
          </div>

          <div className="h-52 flex items-end justify-between gap-3 pt-6 px-2">
            {weeklyData.map((item) => {
              const heightPct = Math.round((item.amount / maxWeekly) * 100);
              const isToday = item.day === 'Hoy';
              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-700">
                    ${(item.amount / 1000).toFixed(1)}k
                  </span>
                  <div className="w-full bg-slate-100 rounded-t-xl h-36 flex items-end overflow-hidden">
                    <div
                      style={{ height: `${Math.max(heightPct, 12)}%` }}
                      className={`w-full rounded-t-xl transition-all duration-500 ${
                        isToday ? 'bg-[#16A34A]' : 'bg-[#2563EB]'
                      }`}
                    />
                  </div>
                  <div className="text-center">
                    <div
                      className={`text-xs font-bold ${
                        isToday ? 'text-[#16A34A]' : 'text-slate-700'
                      }`}
                    >
                      {item.day}
                    </div>
                    <div className="text-[10px] text-slate-400">{item.cars} autos</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Métodos de Pago + Servicios más vendidos */}
        <div className="lg:col-span-5 space-y-6">
          {/* Distribución Métodos de Pago */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-[#101B2D] text-sm mb-3">
              Métodos de Pago (Hoy)
            </h3>
            <div className="w-full h-4 rounded-full bg-slate-100 overflow-hidden flex mb-3">
              <div
                style={{ width: `${cashPct}%` }}
                className="bg-[#16A34A] h-full transition-all"
              />
              <div
                style={{ width: `${transferPct}%` }}
                className="bg-[#2563EB] h-full transition-all"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                <div className="text-slate-500">Efectivo ({cashPct}%)</div>
                <div className="font-extrabold text-slate-900 text-sm mt-0.5">
                  {formatCurrency(stats.cashSales)}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-blue-50/70 border border-blue-100">
                <div className="text-slate-500">Transferencia ({transferPct}%)</div>
                <div className="font-extrabold text-slate-900 text-sm mt-0.5">
                  {formatCurrency(stats.transferSales)}
                </div>
              </div>
            </div>
          </div>

          {/* Servicios Más Solicitados */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold text-[#101B2D] text-sm mb-3">
              Servicios Más Vendidos
            </h3>
            <div className="space-y-3">
              {serviceStats.slice(0, 4).map((srv) => (
                <div key={srv.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-800">{srv.name}</span>
                    <span className="text-slate-500">
                      <strong>{srv.count}</strong> órdenes ({formatCurrency(srv.revenue)})
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${(srv.count / maxSrvCount) * 100}%` }}
                      className="h-full bg-[#101B2D] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// I. PANTALLA: CONFIGURACIÓN & GUÍA DE COMPONENTES SAAS
// ============================================================================
function SettingsView({ userRole }) {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-bold text-[#101B2D] text-base">
              Configuración del Negocio
            </h3>
            <p className="text-xs text-slate-500">
              Parámetros operativos de AutoWash Manager
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700">
            Versión SaaS 1.0
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Nombre Comercial
            </label>
            <input
              type="text"
              defaultValue="AutoWash Manual León"
              disabled={userRole !== 'admin'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-medium min-h-[44px]"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Prefijo de Folios
            </label>
            <input
              type="text"
              defaultValue="AW-"
              disabled={userRole !== 'admin'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 font-mono font-bold min-h-[44px]"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-slate-700 space-y-1">
          <div className="font-bold text-[#101B2D]">
            Regla de Negocio Activa: Bloqueo de Entrega sin Pago
          </div>
          <p>
            El sistema impide marcar cualquier vehículo como <strong>Entregado</strong> mientras
            exista saldo pendiente en Caja, garantizando cero fugas de efectivo en patio.
          </p>
        </div>
      </div>

      {/* Guía de Sistema de Diseño (Referencia para desarrollo) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-[#101B2D] text-base">
          Sistema de Diseño UI (Tokens & Componentes Reutilizables)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#101B2D] text-white font-mono">
            Navy #101B2D
          </div>
          <div className="p-3 rounded-xl bg-[#2563EB] text-white font-mono">
            Primary #2563EB
          </div>
          <div className="p-3 rounded-xl bg-[#16A34A] text-white font-mono">
            Success #16A34A
          </div>
          <div className="p-3 rounded-xl bg-[#F59E0B] text-white font-mono">
            Warning #F59E0B
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
            En espera
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-300">
            En proceso
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800 border border-purple-300">
            En revisión
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
            Terminado
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-200 text-slate-700 border border-slate-300">
            Entregado
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODALES AUXILIARES (EDICIÓN PRECIO, NUEVO EMPLEADO, CORTE DE CAJA)
// ============================================================================
function EditServiceModal({ service, onClose, onSave }) {
  const [name, setName] = useState(service.name);
  const [price, setPrice] = useState(service.price.toString());
  const [duration, setDuration] = useState(service.duration);
  const [description, setDescription] = useState(service.description);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...service,
      name: name.trim() || service.name,
      price: Math.max(0, Number(price) || 0),
      duration: duration.trim() || service.duration,
      description: description.trim()
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-[#101B2D]">Editar Tarifa de Servicio</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Nombre del Servicio</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm min-h-[44px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Precio (MXN)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold min-h-[44px]"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Tiempo Estimado</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm min-h-[44px]"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Descripción</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 min-h-[42px]"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold min-h-[42px]"
          >
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  );
}

function NewEmployeeModal({ onClose, onSave }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Lavador General');

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) onSave(name, role);
        }}
        className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-[#101B2D]">Agregar Nuevo Empleado</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Nombre Completo</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Miguel Ángel Soto"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm min-h-[44px]"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Puesto / Especialidad</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm min-h-[44px]"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 min-h-[42px]"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold min-h-[42px]"
          >
            Registrar Empleado
          </button>
        </div>
      </form>
    </div>
  );
}

function CloseRegisterModal({
  expectedCash,
  initialFloat,
  cashSales,
  transferSales,
  onClose,
  onConfirmClose
}) {
  const [countedInput, setCountedInput] = useState(expectedCash.toString());
  const counted = Number(countedInput) || 0;
  const difference = counted - expectedCash;

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 w-full max-w-md p-6 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-[#101B2D]">Arqueo y Cierre de Caja</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-xs border border-slate-200">
          <div className="flex justify-between">
            <span className="text-slate-500">Fondo Inicial de Caja:</span>
            <span className="font-semibold">{formatCurrency(initialFloat)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Ventas en Efectivo:</span>
            <span className="font-semibold text-emerald-700">
              +{formatCurrency(cashSales)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Ventas por Transferencia (Banco):</span>
            <span className="font-semibold text-blue-700">
              {formatCurrency(transferSales)}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-[#101B2D]">
            <span>Efectivo Esperado en Gaveta:</span>
            <span>{formatCurrency(expectedCash)}</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Efectivo Físico Contado (MXN)
          </label>
          <input
            type="number"
            value={countedInput}
            onChange={(e) => setCountedInput(e.target.value)}
            className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-lg font-extrabold min-h-[48px]"
          />
        </div>

        <div
          className={`p-3.5 rounded-xl border flex items-center justify-between text-xs font-bold ${
            difference === 0
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : difference > 0
              ? 'bg-blue-50 border-blue-200 text-blue-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <span>Diferencia (Sobrante / Faltante):</span>
          <span className="text-base font-extrabold">{formatCurrency(difference)}</span>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 min-h-[44px]"
          >
            Cancelar
          </button>
          <button
            onClick={() => onConfirmClose(counted, difference)}
            className="px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-red-700 text-white text-xs font-bold min-h-[44px]"
          >
            Confirmar Cierre de Caja
          </button>
        </div>
      </div>
    </div>
  );
}