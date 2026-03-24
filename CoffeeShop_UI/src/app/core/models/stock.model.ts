export interface StockLevel {
  id: number;
  ingredientId: number;
  ingredientName: string;
  unit: string;
  quantity: number;
  minThreshold: number;
  lastSaleAt?: string;
  lastRestockAt?: string;
  updatedAt: string;
}

export interface Ingredient {
  id: number;
  name: string;
  unit: string;
  category: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateIngredientRequest {
  name: string;
  unit: string;
  category: string;
}