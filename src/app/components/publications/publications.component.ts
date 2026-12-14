import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-publications',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './publications.component.html',
  styleUrl: './publications.component.scss'
})
export class PublicationsComponent {
  // Add `year` and `link` to an entry to show them on its card.
  publications: { title: string; journal: string; issn: string; description: string; technologies: string[]; year?: string; link?: string }[] = [
    {
      title: 'Surrounding Audio Scene & Event Identification',
      journal: 'JETIR',
      issn: '2349-5162',
      description: 'Built an ML model to classify audio scenes.',
      technologies: ['Python', 'TensorFlow', 'Keras']
    }
  ];
}
