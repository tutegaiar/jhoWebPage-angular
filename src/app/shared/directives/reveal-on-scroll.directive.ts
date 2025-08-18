import {
  Directive,
  ElementRef,
  Renderer2,
  OnInit,
  OnDestroy,
} from '@angular/core';

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
})
export class RevealOnScrollDirective implements OnInit, OnDestroy {
  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.renderer.addClass(this.el.nativeElement, 'visible');
              // Una vez revelado, desconectamos el observer para evitar que se desrevele
              this.observer?.disconnect();
            }
          });
        },
        { threshold: 0.1 }
      );

      this.renderer.addClass(this.el.nativeElement, 'reveal');
      this.observer.observe(this.el.nativeElement);
    }

    // Mostrar siempre el contenido en pantallas pequeñas
    this.handleResize();
    window.addEventListener('resize', this.handleResize.bind(this));
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
    window.removeEventListener('resize', this.handleResize.bind(this));
  }

  private handleResize(): void {
    const windowWidth = window.innerWidth;

    if (windowWidth < 768) {
      this.renderer.addClass(this.el.nativeElement, 'visible');
    }
  }
}
