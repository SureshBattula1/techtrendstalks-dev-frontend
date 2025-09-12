import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { SpeakerCardComponent } from '../../components/speaker-card/speaker-card.component';
import { Speaker } from '../../models/speaker';
import { SpeakersService } from '../../services/speakers.service';

@Component({
  selector: 'app-speakers',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent, FooterComponent, SpeakerCardComponent],
  templateUrl: './speakers.component.html',
  styleUrls: ['./speakers.component.scss']
})
export class SpeakersComponent implements OnInit {
  speakers: Speaker[] = [];
  loading = true;
  searchQuery = '';

  constructor(private speakersService: SpeakersService) {}

  ngOnInit(): void {
    this.loadSpeakers();
  }

  loadSpeakers(): void {
    this.speakersService.loadSpeakers();
    this.speakersService.speakers$.subscribe(speakers => {
      this.speakers = speakers;
      this.loading = false;
    });
  }

  filterSpeakers(): Speaker[] {
    if (!this.searchQuery.trim()) {
      return this.speakers;
    }
    
    const query = this.searchQuery.toLowerCase();
    return this.speakers.filter(speaker => 
      speaker.name.toLowerCase().includes(query) ||
      speaker.title.toLowerCase().includes(query) ||
      speaker.company.toLowerCase().includes(query) ||
      speaker.expertise.some(exp => exp.toLowerCase().includes(query))
    );
  }
}
