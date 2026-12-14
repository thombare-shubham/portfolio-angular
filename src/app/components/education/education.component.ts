import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss'
})
export class EducationComponent {
  education: { degree: string; institution: string; period: string; status?: string; focus?: string; note?: string }[] = [
    {
      degree: 'M.Tech, Data Science & Engineering',
      institution: 'BITS Pilani (WILP)',
      period: '2026 – 2028',
      status: 'Currently pursuing'
    },
    {
      degree: 'M.A., Clinical Psychology',
      institution: 'IGNOU',
      period: '2024 – 2026',
      focus: 'Cognitive psychology, learning and memory'
    },
    {
      degree: 'B.E., Computer Engineering',
      institution: 'Savitribai Phule Pune University',
      period: '2017 – 2021',
      note: 'CGPA 7.85'
    }
  ];
}
