import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TalkCardComponent } from '../talk-card/talk-card.component';
import { Talk } from '../../models/talk';
import { TalksService } from '../../services/talks.service';

@Component({
  selector: 'app-featured-talks',
  standalone: true,
  imports: [CommonModule, RouterModule, TalkCardComponent],
  templateUrl: './featured-talks.component.html',
  styleUrls: ['./featured-talks.component.scss']
})
export class FeaturedTalksComponent implements OnInit {
  featuredTalks: Talk[] = [];
  loading = true;

  constructor(private talksService: TalksService) {}

  ngOnInit(): void {
    this.loadFeaturedTalks();
  }

  loadFeaturedTalks(): void {
    this.talksService.loadFeaturedTalks();
    this.talksService.featuredTalks$.subscribe(talks => {
      this.featuredTalks = talks;
      this.loading = false;
    });
  }
}
