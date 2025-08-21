import {
  Directive,
  ElementRef,
  Renderer2,
  OnInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
})
export class RevealOnScrollDirective implements OnInit, OnDestroy {
  private observer: IntersectionObserver | null = null;
  private isBrowser: boolean;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;

    // Agregar clase inicial
    this.renderer.addClass(this.el.nativeElement, 'reveal');

    // Configurar IntersectionObserver
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.renderer.addClass(this.el.nativeElement, 'visible');
              this.observer?.disconnect(); // Revelado una sola vez
            }
          });
        },
        { threshold: 0.1 }
      );

      this.observer.observe(this.el.nativeElement);
    }

    // Manejo de pantallas pequeñas
    this.handleResize();
    window.addEventListener('resize', this.handleResize);
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;

    this.observer?.disconnect();
    window.removeEventListener('resize', this.handleResize);
  }

  private handleResize = (): void => {
    if (!this.isBrowser) return;

    if (window.innerWidth < 768) {
      this.renderer.addClass(this.el.nativeElement, 'visible');
    }
  };
}
