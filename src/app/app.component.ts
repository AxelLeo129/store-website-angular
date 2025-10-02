import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { Product } from './models/interfaces/products';
import { GeneralService } from './services/general.service';
import Swal from 'sweetalert2';

/**
 * Componente principal de la aplicación.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  public products: Product[] = [];

  /**
   * Constructor del componente.
   * @param router Servicio de enrutamiento.
   * @param generalService Servicio general.
   * @param navbarComponent Componente de la barra de navegación.
   * @param footerComponent Componente del pie de página.
   * @param routerOutlet Componente de la salida del enrutador.
   *
   * Se suscribe al evento de cambio de ruta para que al cambiar de vista, se haga un scroll
   * hacia arriba de la página.
   */
  constructor(private router: Router, private generalService: GeneralService) {}

  /**
   * Inicializa el componente.
   *
   * Se suscribe al evento de cambio de ruta para que al cambiar de vista, se haga un scroll
   * hacia arriba de la página.
   */
  ngOnInit() {
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /**
   * Obtiene los productos filtrodos del servicio general.
   */
  getProducts(event: any): void {
    if(event.lengt == 0) {
      this.products = [];
      return;
    }
    this.generalService.search('products', 'search_tokens', event).then((res: any) => {
      this.products = res;
    }).catch((error) => {
      console.error(error);
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Error al obtener los productos de panadería",
        showConfirmButton: false,
        timer: 1500
      });
    });
  }

  /**
   * Redirige a la vista de detalles del producto.
   * @param id Identificador del producto.
   */
  goToDetails(id: string): void {
    this.products = [];
    this.router.navigate(['/details-product', id]);
  }

}
