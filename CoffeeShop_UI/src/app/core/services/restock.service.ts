import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Restock, CreateRestockRequest } from '../models/restock.model';

@Injectable({ providedIn: 'root' })
export class RestockService {
  private url = `${environment.purchasesApiUrl}/restocks`;

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 20): Observable<any> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'restockedAt,desc');
    return this.http.get<any>(this.url, { params });
  }

  getById(id: number): Observable<Restock> {
    return this.http.get<Restock>(`${this.url}/${id}`);
  }

  create(request: CreateRestockRequest): Observable<Restock> {
    return this.http.post<Restock>(this.url, request);
  }

  getByIngredient(ingredientId: number): Observable<any> {
    return this.http.get<any>(`${this.url}/ingredient/${ingredientId}`);
  }
}