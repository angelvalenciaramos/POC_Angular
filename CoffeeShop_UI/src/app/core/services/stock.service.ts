import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { StockLevel, Ingredient, CreateIngredientRequest } from '../models/stock.model';

@Injectable({ providedIn: 'root' })
export class StockService {
  private stockUrl = `${environment.stockApiUrl}/stock`;
  private ingredientsUrl = `${environment.stockApiUrl}/ingredients`;

  constructor(private http: HttpClient) {}

  getAllStock(): Observable<StockLevel[]> {
    return this.http.get<StockLevel[]>(this.stockUrl);
  }

  getStockById(id: number): Observable<StockLevel> {
    return this.http.get<StockLevel>(`${this.stockUrl}/${id}`);
  }

  getAllIngredients(): Observable<Ingredient[]> {
    return this.http.get<Ingredient[]>(this.ingredientsUrl);
  }

  createIngredient(request: CreateIngredientRequest): Observable<Ingredient> {
    return this.http.post<Ingredient>(this.ingredientsUrl, request);
  }

  updateIngredient(id: number, request: Partial<Ingredient>): Observable<Ingredient> {
    return this.http.put<Ingredient>(`${this.ingredientsUrl}/${id}`, request);
  }
}