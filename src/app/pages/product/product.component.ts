import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GeneralService } from '../../services/general.service';
import { Product } from '../../models/interfaces/products';
import Swal from 'sweetalert2';
import { LoaderComponent } from '../../components/loader/loader.component';
import { Error404Component } from '../error-404/error-404.component';

/**
 * Componente que muestra la lista de productos según la categoría seleccionada.
 * Obtiene los datos desde Firestore y muestra un loader mientras se cargan.
 */
@Component({
  selector: 'app-product',
  imports: [LoaderComponent, Error404Component],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent implements OnInit {

  public products: Product[] = [];
  public loading: boolean = true;
  public title: string = "";

  /**
   * Constructor que inyecta el servicio general para obtener los productos
   * y ActivatedRoute para acceder a los parámetros de la ruta.
   *
   * @param route Servicio para obtener los parámetros de la URL.
   * @param generalService Servicio para obtener datos desde Firestore.
   */
  constructor(private route: ActivatedRoute, private generalService: GeneralService, private router: Router) { }

  /**
   * Ciclo de vida que se ejecuta al iniciar el componente.
   * Obtiene la categoría desde los parámetros de la ruta y carga los productos.
   * También recupera el título guardado de la categoría desde sessionStorage.
   */
  ngOnInit(): void {
    const routeParams: any = this.route.snapshot.params;
    this.getProducts(routeParams.type);
    this.title = sessionStorage.getItem('title') || "";
  }

  /**
   * Cambia la imagen del producto al pasar el mouse sobre él.
   *
   * @param index Índice del producto en la lista.
   */
  onHover(index: number): void {
    this.products[index].currentImage = this.products[index].sliceImage || this.products[index].img;
  }

  /**
   * Cambia la imagen del producto al salir el mouse de él.
   *
   * @param index Índice del producto en la lista.
   */
  onLeave(index: number): void {
    this.products[index].currentImage = this.products[index].img || 'assets/images/normal.png';
  }

  /**
   * Navega a la página de detalles del producto seleccionado.
   *
   * @param id Identificador del producto.
   */
  goToDetails(id: string): void {
    this.router.navigate(['/details-product', id]);
  }

  /**
   * Obtiene los productos filtrados por categoría desde Firestore.
   * Maneja errores mostrando un mensaje con SweetAlert y finaliza quitando el loader.
   *
   * @param category Categoría por la cual filtrar los productos (ejemplo: "panadería").
   */
  getProducts(category: string): void {
    this.generalService.list('products', [['category', '==', category]], [['order', 'asc']]).then((items: any) => {
      this.products = items;
      this.products.map((item: Product) => {
        item.currentImage = item.img;
      });
      console.log(this.products);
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
