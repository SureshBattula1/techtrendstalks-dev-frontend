import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, catchError, of } from 'rxjs';
import { Talk } from '../models/talk';
import { ApiService } from './api.service';
import { MockDataService } from './mock-data.service';

@Injectable({
  providedIn: 'root'
})
export class TalksService {
  private talksSubject = new BehaviorSubject<Talk[]>([]);
  private featuredTalksSubject = new BehaviorSubject<Talk[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);

  public talks$ = this.talksSubject.asObservable();
  public featuredTalks$ = this.featuredTalksSubject.asObservable();
  public loading$ = this.loadingSubject.asObservable();

  constructor(
    private apiService: ApiService,
    private mockDataService: MockDataService
  ) { }

  loadTalks(): void {
    this.loadingSubject.next(true);
    this.apiService.getTalks().pipe(
      catchError(error => {
        console.warn('API not available, using mock data:', error);
        return this.mockDataService.getTalks();
      })
    ).subscribe({
      next: (talks) => {
        this.talksSubject.next(talks);
        this.loadingSubject.next(false);
      },
      error: (error) => {
        console.error('Error loading talks:', error);
        this.loadingSubject.next(false);
      }
    });
  }

  loadFeaturedTalks(): void {
    this.loadingSubject.next(true);
    this.apiService.getFeaturedTalks().pipe(
      catchError(error => {
        console.warn('API not available, using mock data:', error);
        return this.mockDataService.getFeaturedTalks();
      })
    ).subscribe({
      next: (talks) => {
        this.featuredTalksSubject.next(talks);
        this.loadingSubject.next(false);
      },
      error: (error) => {
        console.error('Error loading featured talks:', error);
        this.loadingSubject.next(false);
      }
    });
  }

  getTalk(id: number): Observable<Talk | undefined> {
    return new Observable(observer => {
      this.apiService.getTalk(id).pipe(
        catchError(error => {
          console.warn('API not available, using mock data:', error);
          return this.mockDataService.getTalk(id);
        })
      ).subscribe({
        next: (talk) => observer.next(talk),
        error: (error) => {
          console.error('Error loading talk:', error);
          observer.next(undefined);
        }
      });
    });
  }

  getTalksByLevel(level: string): Talk[] {
    return this.talksSubject.value.filter(talk => talk.level === level);
  }

  getUpcomingTalks(): Talk[] {
    return this.talksSubject.value.filter(talk => talk.status === 'upcoming');
  }

  getLiveTalks(): Talk[] {
    return this.talksSubject.value.filter(talk => talk.status === 'live');
  }
}
