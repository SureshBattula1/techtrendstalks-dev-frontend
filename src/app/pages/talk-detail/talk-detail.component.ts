import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { Talk } from '../../models/talk';
import { TalksService } from '../../services/talks.service';

@Component({
  selector: 'app-talk-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FooterComponent],
  templateUrl: './talk-detail.component.html',
  styleUrls: ['./talk-detail.component.scss']
})
export class TalkDetailComponent implements OnInit {
  talk: Talk | undefined;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private talksService: TalksService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadTalk(id);
    });
  }

  loadTalk(id: number): void {
    this.talksService.getTalk(id).subscribe(talk => {
      this.talk = talk;
      this.loading = false;
    });
  }

  getLevelColor(level: string): string {
    switch (level) {
      case 'Beginner': return 'bg-green-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Advanced': return 'bg-red-500';
      default: return 'bg-primary-500';
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'upcoming': return 'bg-primary-500';
      case 'live': return 'bg-green-500';
      case 'completed': return 'bg-gray-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-primary-500';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'upcoming': return 'Upcoming';
      case 'live': return 'Live Now';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  }

  getAttendancePercentage(): number {
    if (!this.talk) return 0;
    return (this.talk.currentAttendees / this.talk.maxAttendees) * 100;
  }
}
