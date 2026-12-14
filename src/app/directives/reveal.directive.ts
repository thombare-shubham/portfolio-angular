import { AfterViewInit, Directive, ElementRef, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Fades the host in (see `.reveal` in styles.scss) the first time
 * 15% of it scrolls into view, then stops observing.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
  host: { class: 'reveal' }
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  constructor(
    private el: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const node = this.el.nativeElement;
    if (!('IntersectionObserver' in window)) {
      node.classList.add('in');
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      // The first callback fires immediately, possibly with only a sliver visible.
      if (entries.some((entry) => entry.intersectionRatio >= 0.15)) {
        node.classList.add('in');
        this.observer?.disconnect();
      }
    }, { threshold: 0.15 });

    this.observer.observe(node);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
