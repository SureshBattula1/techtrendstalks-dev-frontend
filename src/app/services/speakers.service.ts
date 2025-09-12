import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { Speaker } from '../models/speaker';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class SpeakersService {
  private speakersSubject = new BehaviorSubject<Speaker[]>([]);
  private featuredSpeakersSubject = new BehaviorSubject<Speaker[]>([]);
  private loadingSubject = new BehaviorSubject<boolean>(false);

  public speakers$ = this.speakersSubject.asObservable();
  public featuredSpeakers$ = this.featuredSpeakersSubject.asObservable();
  public loading$ = this.loadingSubject.asObservable();

  constructor(private apiService: ApiService) { }

  loadSpeakers(): void {
    this.loadingSubject.next(true);
    this.apiService.getSpeakers().subscribe({
      next: (speakers) => {
        this.speakersSubject.next(speakers);
        this.loadingSubject.next(false);
      },
      error: (error) => {
        console.error('Error loading speakers:', error);
        this.loadingSubject.next(false);
      }
    });
  }

  loadFeaturedSpeakers(): void {
    this.loadingSubject.next(true);
    this.apiService.getFeaturedSpeakers().subscribe({
      next: (speakers) => {
        this.featuredSpeakersSubject.next(speakers);
        this.loadingSubject.next(false);
      },
      error: (error) => {
        console.error('Error loading featured speakers:', error);
        this.loadingSubject.next(false);
      }
    });
  }

  getSpeaker(id: number): Observable<Speaker> {
    return this.apiService.getSpeaker(id);
  }

  searchSpeakers(query: string): Observable<Speaker[]> {
    return this.apiService.searchSpeakers(query);
  }

  getSpeakersByExpertise(expertise: string): Speaker[] {
    return this.speakersSubject.value.filter(speaker => 
      speaker.expertise.some(exp => exp.toLowerCase().includes(expertise.toLowerCase()))
    );
  }

  getFeaturedSpeakersList(): Speaker[] {
    return this.featuredSpeakersSubject.value;
  }
}
