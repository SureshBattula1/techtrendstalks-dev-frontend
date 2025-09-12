import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Speaker } from '../../models/speaker';

@Component({
  selector: 'app-speaker-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './speaker-card.component.html',
  styleUrls: ['./speaker-card.component.scss']
})
export class SpeakerCardComponent {
  @Input() speaker!: Speaker;
}
