import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Suggestion, SuggestionStatus } from '../models/suggestion.model';

@Injectable({ providedIn: 'root' })
export class SuggestionService {
  private url = `${environment.purchasesApiUrl}/suggestions`;

  constructor(private http: HttpClient) {}

  getAll(status?: SuggestionStatus, page = 0, size = 20): Observable<any> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'createdAt,desc');
    if (status) params = params.set('status', status);
    return this.http.get<any>(this.url, { params });
  }

  getById(id: number): Observable<Suggestion> {
    return this.http.get<Suggestion>(`${this.url}/${id}`);
  }

  approve(id: number): Observable<Suggestion> {
    return this.http.patch<Suggestion>(`${this.url}/${id}/approve`, {});
  }

  dismiss(id: number): Observable<Suggestion> {
    return this.http.patch<Suggestion>(`${this.url}/${id}/dismiss`, {});
  }
}