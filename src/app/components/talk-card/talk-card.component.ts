import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Talk } from '../../models/talk';

@Component({
  selector: 'app-talk-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './talk-card.component.html',
  styleUrls: ['./talk-card.component.scss']
})
export class TalkCardComponent {
  @Input() talk!: Talk;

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
    return (this.talk.currentAttendees / this.talk.maxAttendees) * 100;
  }
}
