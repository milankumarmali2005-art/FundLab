import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
private http = inject(HttpClient);
  private apiUrl = 'http://localhost:44398/api/quiz';

  getCategories() { return this.http.get<any[]>(`${this.apiUrl}/categories`); }
  getQuestions(apiId: number) { return this.http.get<any>(`${this.apiUrl}/questions?categoryId=${apiId}`); }
  submitScore(data: any) { return this.http.post(`${this.apiUrl}/submit`, data); }
  getHistory(userId: number) { return this.http.get<any[]>(`${this.apiUrl}/history/${userId}`); }
}
