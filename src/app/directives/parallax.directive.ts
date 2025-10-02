import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit, Renderer2 } from '@angular/core';
import { fromEvent, Subject } from 'rxjs';
import { takeUntil, throttleTime } from 'rxjs/operators';

@Directive({
  selector: '[appParallax]',
  standalone: true,
})
export class ParallaxDirective implements OnInit, OnDestroy {
  /**
   * Ratio que determina qué tan rápido se mueve el elemento relativo al scroll.
   * 0.5 hace que el elemento se mueva a la mitad de la velocidad del scroll, creando un efecto sutil.
   */
  @Input('appParallax') ratio = 0.5;

  private destroy$ = new Subject<void>();
  private backgroundElement!: HTMLElement;

  constructor(
    private el: ElementRef<HTMLElement>, 
    private zone: NgZone,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    // Crear el efecto parallax envolviendo el fondo
    this.setupParallaxStructure();
    
    this.zone.runOutsideAngular(() => {
      fromEvent(window, 'scroll', { passive: true })
        .pipe(throttleTime(16), takeUntil(this.destroy$)) // ~60 fps
        .subscribe(() => this.update());
    });

    // Realizar una actualización inicial de posición
    this.update();
  }

  private setupParallaxStructure(): void {
    const element = this.el.nativeElement;
    
    // Crear un elemento de fondo que se moverá con parallax
    this.backgroundElement = this.renderer.createElement('div');
    this.renderer.addClass(this.backgroundElement, 'parallax-bg');
    
    // Copiar estilos de fondo al nuevo elemento
    const computedStyle = window.getComputedStyle(element);
    this.renderer.setStyle(this.backgroundElement, 'position', 'absolute');
    this.renderer.setStyle(this.backgroundElement, 'top', '0');
    this.renderer.setStyle(this.backgroundElement, 'left', '0');
    this.renderer.setStyle(this.backgroundElement, 'width', '100%');
    this.renderer.setStyle(this.backgroundElement, 'height', '400%'); // Más grande para un movimiento parallax más dramático
    this.renderer.setStyle(this.backgroundElement, 'background-image', computedStyle.backgroundImage);
    this.renderer.setStyle(this.backgroundElement, 'background-size', 'cover');
    this.renderer.setStyle(this.backgroundElement, 'background-position', 'center center');
    this.renderer.setStyle(this.backgroundElement, 'background-repeat', 'no-repeat');
    this.renderer.setStyle(this.backgroundElement, 'will-change', 'transform');
    this.renderer.setStyle(this.backgroundElement, 'z-index', '-1');
    
    // Configurar el contenedor
    this.renderer.setStyle(element, 'position', 'relative');
    this.renderer.setStyle(element, 'overflow', 'hidden');
    this.renderer.setStyle(element, 'background-image', 'none'); // Remover fondo original
    
    // Insertar el elemento de fondo
    this.renderer.appendChild(element, this.backgroundElement);
  }

  private update(): void {
    const element = this.el.nativeElement;
    const rect = element.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Calcular el desplazamiento parallax basado en la posición del elemento en el viewport
    const elementTop = rect.top + scrollTop;
    const windowHeight = window.innerHeight;
    
    // Solo aplicar parallax cuando el elemento está en o cerca del viewport
    if (rect.bottom >= -100 && rect.top <= windowHeight + 100) {
      const offsetY = (scrollTop - elementTop) * this.ratio;
      this.backgroundElement.style.transform = `translate3d(0, ${offsetY}px, 0)`;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
} 