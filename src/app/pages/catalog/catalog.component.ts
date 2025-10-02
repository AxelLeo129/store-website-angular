import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { GeneralService } from '../../services/general.service';
import { Catalog } from '../../models/interfaces/catalog';
import Swal from 'sweetalert2';
import { LoaderComponent } from '../../components/loader/loader.component';

/**
 * Componente que muestra el catálogo de categorías disponibles.
 * Permite navegar hacia los productos de cada categoría.
 */
@Component({
  selector: 'app-catalog',
  imports: [RouterModule, LoaderComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements OnInit {

  public catalogs: Catalog[] = [];
  public loading: boolean = true;

  /**
   * Inyecta el servicio general para obtener los catálogos y el Router para la navegación.
   * @param generalService Servicio para obtener datos desde Firestore.
   * @param router Servicio de Angular Router para navegación.
   */
  constructor(private generalService: GeneralService, private router: Router) { }

  /**
   * Ciclo de vida que se ejecuta al iniciar el componente.
   * Llama al método para obtener los catálogos.
   */
  ngOnInit(): void {
    this.getCatalogs();
  }

  /**
   * Navega a la vista de productos según el tipo de categoría seleccionada.
   * También guarda el título en `sessionStorage` para su posterior uso.
   * 
   * @param type Tipo de categoría seleccionada.
   * @param title Título de la categoría para mostrar en la siguiente vista.
   */
  goToProducts(type: string, title: string): void {
    sessionStorage.setItem('title', title);
    this.router.navigate(['/product', type]);
  }

  /**
   * Obtiene los catálogos desde Firestore ordenados por el campo `order`.
   * Maneja errores mostrando un mensaje con SweetAlert y finaliza quitando el loader.
   */
  getCatalogs(): void {
    this.generalService.list('catalog', [], [['order', 'asc']]).then((items: any) => {
      this.catalogs = items;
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
    })
  }

}
