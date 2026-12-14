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
  // 720×900 WebP cut from 1DSC_5950.jpg (4:5 crop, watermark kept whole).
  profileImage = 'assets/images/profile-hero.webp';
}
