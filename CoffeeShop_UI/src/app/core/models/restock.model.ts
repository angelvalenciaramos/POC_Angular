export interface Restock {
  id: number;
  suggestionId?: number;
  employeeId: number;
  ingredientId: number;
  ingredientName: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
  supplierName: string;
  restockedAt: string;
  createdAt: string;
}

export interface CreateRestockRequest {
  suggestionId?: number;
  employeeId: number;
  ingredientId: number;
  ingredientName: string;
  quantity: number;
  unitCost: number;
  supplierName: string;
}