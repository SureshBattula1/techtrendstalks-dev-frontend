import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { TalkCardComponent } from '../../components/talk-card/talk-card.component';
import { Talk } from '../../models/talk';
import { TalksService } from '../../services/talks.service';

@Component({
  selector: 'app-talks',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent, FooterComponent, TalkCardComponent],
  templateUrl: './talks.component.html',
  styleUrls: ['./talks.component.scss']
})
export class TalksComponent implements OnInit {
  talks: Talk[] = [];
  loading = true;
  selectedCategory = 'all';
  selectedLevel = 'all';

  categories = ['all', 'Web Development', 'AI & Machine Learning', 'Mobile Development', 'DevOps', 'Data Science'];
  levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  constructor(private talksService: TalksService) {}

  ngOnInit(): void {
    this.loadTalks();
  }

  loadTalks(): void {
    this.talksService.loadTalks();
    this.talksService.talks$.subscribe(talks => {
      this.talks = talks;
      this.loading = false;
    });
  }

  filterTalks(): Talk[] {
    let filtered = this.talks;

    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(talk => talk.category === this.selectedCategory);
    }

    if (this.selectedLevel !== 'all') {
      filtered = filtered.filter(talk => talk.level === this.selectedLevel);
    }

    return filtered;
  }
}
