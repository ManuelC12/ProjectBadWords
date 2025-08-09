import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BadWordsService {
  private baseUrl = 'https://localhost:44396/api/BadWords'; // Cambia a tu endpoint real

  constructor(private http: HttpClient) { }

  getAll(): Observable<string[]> {
    return this.http.get<string[]>(this.baseUrl + '/GetCoemments');
  }

  addWord(comment: { Texto: string }) {
    return this.http.post('https://localhost:44396/api/BadWords/PostComment', comment);
  }


  // addWords(words: string[]): Observable<any> {
  //   return this.http.post(`${this.baseUrl}/bulk`, words);
  // }

  // deleteWord(word: string): Observable<any> {
  //   return this.http.delete(`${this.baseUrl}/${encodeURIComponent(word)}`);
  // }
}
