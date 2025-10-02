import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { GeneralService } from '../../services/general.service';
import { Banner } from '../../models/interfaces/banner';
import Swal from 'sweetalert2';

/**
 * Componente encargado de mostrar un banner publicitario en la aplicación.
 * Obtiene los datos del banner desde Firestore al inicializarse.
 */
@Component({
  selector: 'app-banner',
  imports: [],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.scss'
})
export class BannerComponent implements OnInit {

  public banner: Banner = {  image: '', id: '' };
  @Output() loadingFinished = new EventEmitter<void>();
  @Input() key!: string;

  /**
   * Inyecta el servicio general para realizar la consulta del banner.
   * @param generalService Servicio encargado de interactuar con Firestore.
   */
  constructor(private generalService: GeneralService) { }

  /**
   * Ciclo de vida de Angular que se ejecuta al inicializar el componente.
   * Llama a la función para obtener el banner desde Firestore.
   */
  ngOnInit(): void {
      this.getBanner();
  }

  /**
   * Obtiene los datos del banner desde Firestore utilizando el servicio general.
   * Asigna los datos obtenidos al objeto `banner`.
   */
  getBanner(): void {
    this.generalService.list('banner', [['key', '==', this.key]]).then((res: any) => {
      this.banner = res[0];
    }).catch((error: any) => {
      console.error(error);
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Error al obtener el banner",
        showConfirmButton: false,
        timer: 1500
      });
    }).finally(() => this.loadingFinished.emit());
  }

}
