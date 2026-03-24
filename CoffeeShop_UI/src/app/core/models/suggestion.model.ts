export type SuggestionStatus = 'PENDING' | 'APPROVED' | 'DONE' | 'DISMISSED';

export interface Suggestion {
  id: number;
  ingredientId: number;
  ingredientName: string;
  currentLevel: number;
  minThreshold: number;
  status: SuggestionStatus;
  createdAt: string;
  resolvedAt?: string;
}