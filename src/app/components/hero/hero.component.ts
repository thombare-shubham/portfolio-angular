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
  // 400×200 face crop of 1DSC_5950.jpg, shown as a pill inside the headline.
  profileImage = 'assets/images/profile-avatar.webp';
}
