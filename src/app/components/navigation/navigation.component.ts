import { Component, NgZone, OnDestroy, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss'
})
export class NavigationComponent implements OnDestroy {
  menuOpen = false;
  activeHref = '#hero';

  navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Publications', href: '#publications' },
    { name: 'Awards', href: '#awards' },
    { name: 'Contact', href: '#contact' }
  ];

  private observer?: IntersectionObserver;

  constructor(private zone: NgZone) {
    // Runs in the browser only, once every section on the page has rendered.
    afterNextRender(() => this.watchSections());
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  // A section becomes active when it crosses a thin band around the middle of the viewport.
  private watchSections() {
    if (!('IntersectionObserver' in window)) {
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).pop();
      if (current) {
        this.zone.run(() => (this.activeHref = '#' + current.target.id));
      }
    }, { rootMargin: '-45% 0px -50% 0px' });

    for (const link of this.navLinks) {
      const section = document.querySelector(link.href);
      if (section) {
        this.observer.observe(section);
      }
    }
  }
}
