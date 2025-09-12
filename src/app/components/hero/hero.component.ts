import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  stats = [
    { number: '10+', label: 'Tech Trends Talks' },
    { number: '10+', label: 'Expert Speakers' },
    { number: '15+', label: 'Attendees' },
    { number: '5+', label: 'Companies' }
  ];

  ngOnInit(): void {
    // Add any initialization logic here
  }
}
