import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Ingredient, CreateIngredientRequest } from '../models/stock.model';

@Injectable({ providedIn: 'root' })
export class IngredientService {
  private url = `${environment.stockApiUrl}/ingredients`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Ingredient[]> {
    return this.http.get<Ingredient[]>(this.url);
  }

  getById(id: number): Observable<Ingredient> {
    return this.http.get<Ingredient>(`${this.url}/${id}`);
  }

  create(request: CreateIngredientRequest): Observable<Ingredient> {
    return this.http.post<Ingredient>(this.url, request);
  }

  update(id: number, request: Partial<Ingredient>): Observable<Ingredient> {
    return this.http.put<Ingredient>(`${this.url}/${id}`, request);
  }
}