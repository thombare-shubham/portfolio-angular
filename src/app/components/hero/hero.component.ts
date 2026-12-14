import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  leafIndices = Array.from({ length: 10 }, (_, i) => i + 1);
  // Full-frame WebPs made from 1DSC_5950.jpg; the browser picks a size via srcset.
  profileImage = {
    src: 'assets/images/profile-hero-1200.webp',
    srcset: 'assets/images/profile-hero-800.webp 800w, assets/images/profile-hero-1200.webp 1200w'
  };
}
