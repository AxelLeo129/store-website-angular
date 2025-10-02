import { Component, ElementRef, EventEmitter, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { CarrouselItem } from '../../models/interfaces/carrousel-item';
import { GeneralService } from '../../services/general.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart as faHeartSolid, IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2'

/**
 * Componente Carrusel
 * Muestra dos carruseles automáticos de productos (panadería y pastelería) con scroll automático,
 * corazones de favoritos y pausa al pasar el cursor.
 */
@Component({
  selector: 'app-carrusel',
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './carrusel.component.html',
  styleUrl: './carrusel.component.scss'
})
export class CarruselComponent implements OnInit, OnDestroy {

  public bakery: CarrouselItem[] = [];
  public pastry: CarrouselItem[] = [];
  @ViewChild('carouselContainer') carouselContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('carouselContainer1') carouselContainer1!: ElementRef<HTMLDivElement>;
  public faHeartSolid: IconDefinition = faHeartSolid;
  public faHeartRegular: IconDefinition = faHeartRegular;
  @Output() loadingFinished = new EventEmitter<void>();
  private loading: boolean = true;
  private loading1: boolean = true;

  // Variables para manejar el scroll automático y las interacciones táctiles
  private autoScrollIntervals: Map<HTMLDivElement, any> = new Map();
  private touchStates: Map<HTMLDivElement, {
    isPaused: boolean,
    isUserInteracting: boolean,
    touchStartTime: number,
    lastTouchTime: number
  }> = new Map();

  /**
   * Constructor que inyecta el servicio general para obtener los datos.
   * @param generalService Servicio para obtener los datos del carrusel.
   */
  constructor(private generalService: GeneralService) { }

  /**
   * Método del ciclo de vida que carga los productos de panadería y pastelería al iniciar el componente.
   */
  ngOnInit(): void {
    this.getBakery();
    this.getPastry();
  }

  private checkLoadingFinished() {
    if (!this.loading && !this.loading1) {
      this.loadingFinished.emit();
    }
  }

  /**
   * Cambia el estado de favorito de un producto.
   * @param item Producto del carrusel al que se le cambia el estado de favorito.
   */
  toggleFavorite(item: CarrouselItem) {
    item.favorite = !item.favorite;
  }

  /**
   * Inicializa el estado táctil para un contenedor del carrusel
   * @param container Elemento HTML del carrusel
   */
  private initializeTouchState(container: HTMLDivElement): void {
    this.touchStates.set(container, {
      isPaused: false,
      isUserInteracting: false,
      touchStartTime: 0,
      lastTouchTime: 0
    });
  }

  /**
   * Desplaza automáticamente un carrusel de derecha a izquierda y viceversa,
   * deteniéndose mientras el usuario mantiene el cursor sobre él o está interactuando.
   * @param container Elemento HTML del carrusel a desplazar.
   */
  autoScroll(container: HTMLDivElement): void {
    this.initializeTouchState(container);

    const scrollMax = container.scrollWidth - container.clientWidth;
    const velocidad = window.innerWidth <= 768 ? 100 : 5;
    let direccion = 1; // 1 = derecha, -1 = izquierda

    // Eventos de mouse para desktop
    container.addEventListener('mouseenter', () => {
      const state = this.touchStates.get(container);
      if (state) state.isPaused = true;
    });

    container.addEventListener('mouseleave', () => {
      const state = this.touchStates.get(container);
      if (state && !state.isUserInteracting) {
        state.isPaused = false;
      }
    });

    // Eventos táctiles para móviles
    container.addEventListener('touchstart', (e) => {
      if (e.target instanceof HTMLElement && container.contains(e.target)) {
        const state = this.touchStates.get(container);
        if (state) {
          state.isUserInteracting = true;
          state.isPaused = true;
        }
      }
    }, { passive: true });


    container.addEventListener('touchmove', (e) => {
      const state = this.touchStates.get(container);
      if (state) {
        state.isUserInteracting = true;
        state.isPaused = true;
      }
    }, { passive: true });

    container.addEventListener('touchend', () => {
      const state = this.touchStates.get(container);
      if (state) {
        state.isUserInteracting = false;
        state.isPaused = false; // Reanuda el scroll automático inmediatamente tras el toque
      }
    }, { passive: true });

    // Prevenir scroll automático durante gestos de scroll manual
    container.addEventListener('scroll', () => {
      const state = this.touchStates.get(container);
      if (state && (Date.now() - state.lastTouchTime) < 100) {
        state.isUserInteracting = true;
        state.isPaused = true;
      }
    }, { passive: true });

    const interval = setInterval(() => {
      const state = this.touchStates.get(container);

      // Solo mover si no está pausado y el usuario no está interactuando
      if (!state?.isPaused && !state?.isUserInteracting) {
        container.scrollLeft += velocidad * direccion;

        if (container.scrollLeft >= scrollMax) {
          direccion = -1; // Cambia a izquierda
        } else if (container.scrollLeft <= 0) {
          direccion = 1; // Cambia a derecha
        }
      }
    }, 10); // ~100 FPS

    // Guardar referencia del interval para poder limpiarlo si es necesario
    this.autoScrollIntervals.set(container, interval);
  }

  /**
   * Obtiene los productos de panadería desde Firestore y activa el scroll automático.
   */
  getBakery(): void {
    this.generalService.list('carrousel', [['type', '==', 'panaderia']]).then((items: any) => {
      this.bakery = items;
      setTimeout(() => this.autoScroll(this.carouselContainer.nativeElement), 0);
    }).catch((error) => {
      console.error(error);
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Error al obtener los productos de panadería",
        showConfirmButton: false,
        timer: 1500
      });
    }).finally(() => {
      this.loading = false;
      this.checkLoadingFinished();
    })
  }

  /**
   * Obtiene los productos de pastelería desde Firestore y activa el scroll automático.
   */
  getPastry(): void {
    this.generalService.list('carrousel', [['type', '==', 'pasteleria']]).then((items: any) => {
      this.pastry = items;
      setTimeout(() => this.autoScroll(this.carouselContainer1.nativeElement), 0);
    }).catch((error) => {
      console.error(error);
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Error al obtener los productos de pastelería",
        showConfirmButton: false,
        timer: 1500
      })
    }).finally(() => {
      this.loading1 = false;
      this.checkLoadingFinished();
    })
  }

  /**
   * Limpia los intervals cuando el componente se destruye
   */
  ngOnDestroy(): void {
    this.autoScrollIntervals.forEach((interval) => {
      clearInterval(interval);
    });
    this.autoScrollIntervals.clear();
    this.touchStates.clear();
  }
}
