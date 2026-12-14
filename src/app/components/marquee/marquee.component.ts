import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-marquee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marquee.component.html',
  styleUrl: './marquee.component.scss'
})
export class MarqueeComponent {
  // Engineering, data and psychology, taken from the About section.
  items = [
    'Java',
    'Spring Boot',
    'Angular',
    'Microservices',
    'Cognitive Psychology',
    'Python',
    'Machine Learning',
    'Data Science',
    'TypeScript',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Microsoft Azure'
  ];
}
