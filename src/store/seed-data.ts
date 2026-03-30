import { InventoryMode, PaymentMethod, Role } from './types';

export const seedUsers: Array<{
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
}> = [
  {
    id: 'u-1',
    name: 'Daniel Moreno',
    email: 'admin@ferreteria.local',
    password: 'Admin123*',
    role: 'admin',
  },
  {
    id: 'u-2',
    name: 'Laura Rojas',
    email: 'ventas@ferreteria.local',
    password: 'Ventas123*',
    role: 'seller',
  },
];

export const seedProducts: Array<{
  id: string;
  sku: string;
  name: string;
  category: string;
  brand: string;
  unit: string;
  aisle: string;
  inventoryMode: InventoryMode;
  purchaseUnitName: string | null;
  purchaseUnitQuantity: number | null;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}> = [
  {
    id: 'p-1',
    sku: 'MART-001',
    name: 'Martillo 16 oz',
    category: 'Herramientas manuales',
    brand: 'Truper',
    unit: 'unidad',
    aisle: 'A1',
    inventoryMode: 'unit',
    purchaseUnitName: null,
    purchaseUnitQuantity: null,
    price: 12500,
    cost: 7200,
    stock: 24,
    minStock: 10,
    description: 'Martillo con mango ergonomico para uso general.',
    createdAt: '2026-03-20T08:00:00.000Z',
    updatedAt: '2026-03-29T16:10:00.000Z',
  },
  {
    id: 'p-2',
    sku: 'TALD-002',
    name: 'Taladro percutor 650W',
    category: 'Herramientas electricas',
    brand: 'Bosch',
    unit: 'unidad',
    aisle: 'B2',
    inventoryMode: 'unit',
    purchaseUnitName: null,
    purchaseUnitQuantity: null,
    price: 89900,
    cost: 65000,
    stock: 6,
    minStock: 4,
    description: 'Taladro percutor para concreto, madera y metal.',
    createdAt: '2026-03-21T08:00:00.000Z',
    updatedAt: '2026-03-29T15:05:00.000Z',
  },
  {
    id: 'p-3',
    sku: 'TORN-003',
    name: 'Caja de tornillos 2"',
    category: 'Fijaciones',
    brand: 'Sika',
    unit: 'caja',
    aisle: 'C1',
    inventoryMode: 'unit',
    purchaseUnitName: null,
    purchaseUnitQuantity: null,
    price: 6800,
    cost: 3100,
    stock: 42,
    minStock: 15,
    description: 'Tornillos zincados para madera, caja x100.',
    createdAt: '2026-03-21T08:00:00.000Z',
    updatedAt: '2026-03-28T14:20:00.000Z',
  },
  {
    id: 'p-4',
    sku: 'PVC-004',
    name: 'Tubo PVC 1/2"',
    category: 'Plomeria',
    brand: 'Pavco',
    unit: 'unidad',
    aisle: 'D3',
    inventoryMode: 'unit',
    purchaseUnitName: null,
    purchaseUnitQuantity: null,
    price: 4150,
    cost: 2200,
    stock: 12,
    minStock: 12,
    description: 'Tubo PVC presion para instalaciones hidraulicas.',
    createdAt: '2026-03-22T08:00:00.000Z',
    updatedAt: '2026-03-29T18:30:00.000Z',
  },
  {
    id: 'p-5',
    sku: 'PINT-005',
    name: 'Pintura blanca mate 1 galon',
    category: 'Pinturas',
    brand: 'Pintuco',
    unit: 'galon',
    aisle: 'E4',
    inventoryMode: 'unit',
    purchaseUnitName: null,
    purchaseUnitQuantity: null,
    price: 21400,
    cost: 14800,
    stock: 9,
    minStock: 8,
    description: 'Pintura interior de alto cubrimiento.',
    createdAt: '2026-03-22T08:00:00.000Z',
    updatedAt: '2026-03-29T17:30:00.000Z',
  },
  {
    id: 'p-6',
    sku: 'LLAV-006',
    name: 'Llave ajustable 10"',
    category: 'Herramientas manuales',
    brand: 'Stanley',
    unit: 'unidad',
    aisle: 'A2',
    inventoryMode: 'unit',
    purchaseUnitName: null,
    purchaseUnitQuantity: null,
    price: 18750,
    cost: 10500,
    stock: 3,
    minStock: 5,
    description: 'Llave cromada para trabajos de ajuste y mantenimiento.',
    createdAt: '2026-03-23T08:00:00.000Z',
    updatedAt: '2026-03-29T10:15:00.000Z',
  },
  {
    id: 'p-7',
    sku: 'THIN-007',
    name: 'Thinner industrial',
    category: 'Disolventes',
    brand: 'Andino',
    unit: 'ml',
    aisle: 'F2',
    inventoryMode: 'fractionable',
    purchaseUnitName: 'Pimpina',
    purchaseUnitQuantity: 20000,
    price: 13,
    cost: 9,
    stock: 19054,
    minStock: 4000,
    description: 'Producto fraccionable vendido por presentaciones fijas.',
    createdAt: '2026-03-24T08:00:00.000Z',
    updatedAt: '2026-03-30T17:10:00.000Z',
  },
];

export const seedProductPresentations = [
  {
    id: 'pp-1',
    productId: 'p-7',
    name: '1 galon',
    quantity: 3785,
    price: 48000,
    sortOrder: 1,
  },
  {
    id: 'pp-2',
    productId: 'p-7',
    name: '1/2 galon',
    quantity: 1892,
    price: 24500,
    sortOrder: 2,
  },
  {
    id: 'pp-3',
    productId: 'p-7',
    name: '1/4 galon',
    quantity: 946,
    price: 12500,
    sortOrder: 3,
  },
];

export const seedMovements = [
  {
    id: 'm-1',
    productId: 'p-1',
    productName: 'Martillo 16 oz',
    type: 'entry' as const,
    quantity: 30,
    unitLabel: 'unidad',
    note: 'Carga inicial de inventario',
    performedBy: 'Daniel Moreno',
    createdAt: '2026-03-20T08:15:00.000Z',
  },
  {
    id: 'm-2',
    productId: 'p-2',
    productName: 'Taladro percutor 650W',
    type: 'entry' as const,
    quantity: 8,
    unitLabel: 'unidad',
    note: 'Compra proveedor Bosch',
    performedBy: 'Daniel Moreno',
    createdAt: '2026-03-21T10:30:00.000Z',
  },
  {
    id: 'm-3',
    productId: 'p-3',
    productName: 'Caja de tornillos 2"',
    type: 'entry' as const,
    quantity: 50,
    unitLabel: 'caja',
    note: 'Reposicion semanal',
    performedBy: 'Daniel Moreno',
    createdAt: '2026-03-21T12:00:00.000Z',
  },
  {
    id: 'm-4',
    productId: 'p-4',
    productName: 'Tubo PVC 1/2"',
    type: 'entry' as const,
    quantity: 18,
    unitLabel: 'unidad',
    note: 'Lote de apertura',
    performedBy: 'Daniel Moreno',
    createdAt: '2026-03-22T11:00:00.000Z',
  },
  {
    id: 'm-5',
    productId: 'p-5',
    productName: 'Pintura blanca mate 1 galon',
    type: 'entry' as const,
    quantity: 12,
    unitLabel: 'galon',
    note: 'Compra inicial',
    performedBy: 'Daniel Moreno',
    createdAt: '2026-03-22T15:30:00.000Z',
  },
  {
    id: 'm-6',
    productId: 'p-6',
    productName: 'Llave ajustable 10"',
    type: 'entry' as const,
    quantity: 5,
    unitLabel: 'unidad',
    note: 'Carga inicial',
    performedBy: 'Daniel Moreno',
    createdAt: '2026-03-23T09:45:00.000Z',
  },
  {
    id: 'm-7',
    productId: 'p-6',
    productName: 'Llave ajustable 10"',
    type: 'sale' as const,
    quantity: -2,
    unitLabel: 'unidad',
    note: 'Venta mostrador',
    performedBy: 'Laura Rojas',
    createdAt: '2026-03-29T10:15:00.000Z',
  },
  {
    id: 'm-8',
    productId: 'p-1',
    productName: 'Martillo 16 oz',
    type: 'sale' as const,
    quantity: -6,
    unitLabel: 'unidad',
    note: 'Venta factura FV-0001',
    performedBy: 'Laura Rojas',
    createdAt: '2026-03-29T16:10:00.000Z',
  },
  {
    id: 'm-9',
    productId: 'p-7',
    productName: 'Thinner industrial',
    type: 'entry' as const,
    quantity: 20000,
    unitLabel: 'ml',
    note: 'Compra de pimpina para venta menudeada',
    performedBy: 'Daniel Moreno',
    createdAt: '2026-03-24T09:00:00.000Z',
  },
  {
    id: 'm-10',
    productId: 'p-7',
    productName: 'Thinner industrial',
    type: 'sale' as const,
    quantity: -946,
    unitLabel: 'ml',
    note: 'Venta factura FV-0003 · 1 x 1/4 galon',
    performedBy: 'Laura Rojas',
    createdAt: '2026-03-30T17:10:00.000Z',
  },
];

export const seedSales: Array<{
  id: string;
  invoiceNumber: string;
  customerName: string;
  paymentMethod: PaymentMethod;
  sellerName: string;
  total: number;
  createdAt: string;
  items: Array<{
    id: string;
    saleId: string;
    productId: string;
    productName: string;
    quantity: number;
    quantityBase: number;
    unitPrice: number;
    subtotal: number;
    unitLabel: string;
    presentationId: string | null;
    presentationName: string | null;
  }>;
}> = [
  {
    id: 's-1',
    invoiceNumber: 'FV-0001',
    customerName: 'Constructora Omega',
    paymentMethod: 'transfer',
    sellerName: 'Laura Rojas',
    total: 88500,
    createdAt: '2026-03-29T16:10:00.000Z',
    items: [
      {
        id: 'si-1',
        saleId: 's-1',
        productId: 'p-1',
        productName: 'Martillo 16 oz',
        quantity: 4,
        quantityBase: 4,
        unitPrice: 12500,
        subtotal: 50000,
        unitLabel: 'unidad',
        presentationId: null,
        presentationName: null,
      },
      {
        id: 'si-2',
        saleId: 's-1',
        productId: 'p-3',
        productName: 'Caja de tornillos 2"',
        quantity: 2,
        quantityBase: 2,
        unitPrice: 6800,
        subtotal: 13600,
        unitLabel: 'caja',
        presentationId: null,
        presentationName: null,
      },
      {
        id: 'si-3',
        saleId: 's-1',
        productId: 'p-4',
        productName: 'Tubo PVC 1/2"',
        quantity: 6,
        quantityBase: 6,
        unitPrice: 4150,
        subtotal: 24900,
        unitLabel: 'unidad',
        presentationId: null,
        presentationName: null,
      },
    ],
  },
  {
    id: 's-2',
    invoiceNumber: 'FV-0002',
    customerName: 'Cliente de mostrador',
    paymentMethod: 'cash',
    sellerName: 'Laura Rojas',
    total: 108650,
    createdAt: '2026-03-30T14:20:00.000Z',
    items: [
      {
        id: 'si-4',
        saleId: 's-2',
        productId: 'p-2',
        productName: 'Taladro percutor 650W',
        quantity: 1,
        quantityBase: 1,
        unitPrice: 89900,
        subtotal: 89900,
        unitLabel: 'unidad',
        presentationId: null,
        presentationName: null,
      },
      {
        id: 'si-5',
        saleId: 's-2',
        productId: 'p-6',
        productName: 'Llave ajustable 10"',
        quantity: 1,
        quantityBase: 1,
        unitPrice: 18750,
        subtotal: 18750,
        unitLabel: 'unidad',
        presentationId: null,
        presentationName: null,
      },
    ],
  },
  {
    id: 's-3',
    invoiceNumber: 'FV-0003',
    customerName: 'Cliente menudeo',
    paymentMethod: 'cash',
    sellerName: 'Laura Rojas',
    total: 12500,
    createdAt: '2026-03-30T17:10:00.000Z',
    items: [
      {
        id: 'si-6',
        saleId: 's-3',
        productId: 'p-7',
        productName: 'Thinner industrial',
        quantity: 1,
        quantityBase: 946,
        unitPrice: 12500,
        subtotal: 12500,
        unitLabel: 'ml',
        presentationId: 'pp-3',
        presentationName: '1/4 galon',
      },
    ],
  },
];
