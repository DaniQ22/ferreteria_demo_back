export type Role = 'admin' | 'seller';
export type MovementType = 'entry' | 'sale' | 'adjustment';
export type PaymentMethod = 'cash' | 'card' | 'transfer';
export type InventoryMode = 'unit' | 'fractionable';

export interface ProductPresentation {
  id: string;
  name: string;
  quantity: number;
  price: number;
  sortOrder: number;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface Product {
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
  presentations: ProductPresentation[];
  createdAt: string;
  updatedAt: string;
}

export interface InventoryMovement {
  id: string;
  productId: string;
  productName: string;
  type: MovementType;
  quantity: number;
  unitLabel: string;
  note: string;
  performedBy: string;
  createdAt: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  quantityBase: number;
  unitPrice: number;
  subtotal: number;
  unitLabel: string;
  presentationId: string | null;
  presentationName: string | null;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  customerName: string;
  paymentMethod: PaymentMethod;
  sellerName: string;
  total: number;
  items: SaleItem[];
  createdAt: string;
}
