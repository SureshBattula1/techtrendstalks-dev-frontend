import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Talk } from '../models/talk';
import { Speaker } from '../models/speaker';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) { }

  // Talks API
  getTalks(): Observable<Talk[]> {
    return this.http.get<Talk[]>(`${this.baseUrl}/talks`);
  }

  getTalk(id: number): Observable<Talk> {
    return this.http.get<Talk>(`${this.baseUrl}/talks/${id}`);
  }

  getFeaturedTalks(): Observable<Talk[]> {
    return this.http.get<Talk[]>(`${this.baseUrl}/talks/featured`);
  }

  getTalksByCategory(category: string): Observable<Talk[]> {
    return this.http.get<Talk[]>(`${this.baseUrl}/talks/category/${category}`);
  }

  // Speakers API
  getSpeakers(): Observable<Speaker[]> {
    return this.http.get<Speaker[]>(`${this.baseUrl}/speakers`);
  }

  getSpeaker(id: number): Observable<Speaker> {
    return this.http.get<Speaker>(`${this.baseUrl}/speakers/${id}`);
  }

  getFeaturedSpeakers(): Observable<Speaker[]> {
    return this.http.get<Speaker[]>(`${this.baseUrl}/speakers/featured`);
  }

  // Search API
  searchTalks(query: string): Observable<Talk[]> {
    return this.http.get<Talk[]>(`${this.baseUrl}/search/talks?q=${query}`);
  }

  searchSpeakers(query: string): Observable<Speaker[]> {
    return this.http.get<Speaker[]>(`${this.baseUrl}/search/speakers?q=${query}`);
  }
}
