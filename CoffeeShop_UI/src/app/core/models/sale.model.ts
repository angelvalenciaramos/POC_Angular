export interface SaleItem {
  id: number;
  ingredientId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Sale {
  id: number;
  employeeId: number;
  totalAmount: number;
  status: 'COMPLETED' | 'VOID';
  notes?: string;
  soldAt: string;
  createdAt: string;
  items: SaleItem[];
}

export interface CreateSaleRequest {
  employeeId: number;
  items: CreateSaleItemRequest[];
  notes?: string;
}

export interface CreateSaleItemRequest {
  ingredientId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
}