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
  // Core technologies, taken from the skills listed in the About section.
  items = [
    'Java',
    'Spring Boot',
    'Spring AI',
    'Hibernate',
    'Microservices',
    'Angular',
    'TypeScript',
    'Oracle',
    'PostgreSQL',
    'Redis',
    'Docker',
    'Microsoft Azure'
  ];
}
