import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Sale, CreateSaleRequest } from '../models/sale.models';

@Injectable({ providedIn: 'root' })
export class SaleService {
  private url = `${environment.purchasesApiUrl}/sales`;

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 20): Observable<any> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'soldAt,desc');
    return this.http.get<any>(this.url, { params });
  }

  getById(id: number): Observable<Sale> {
    return this.http.get<Sale>(`${this.url}/${id}`);
  }

  create(request: CreateSaleRequest): Observable<Sale> {
    return this.http.post<Sale>(this.url, request);
  }

  voidSale(id: number): Observable<Sale> {
    return this.http.patch<Sale>(`${this.url}/${id}/void`, {});
  }
}