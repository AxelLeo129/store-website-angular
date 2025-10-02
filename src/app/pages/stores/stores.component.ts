import { departments } from './../../utils/constants';
import { Component, OnInit } from '@angular/core';
import { LoaderComponent } from '../../components/loader/loader.component';
import { GoogleMapsModule } from '@angular/google-maps';
import { CommonModule } from '@angular/common';
import { MapMarker } from '../../models/interfaces/google';
import { GeneralService } from '../../services/general.service';
import { Store } from '../../models/interfaces/store';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
import { Department } from '../../models/interfaces/department';
import { AutocompleteComponent } from '../../components/autocomplete/autocomplete.component';
import { WhereFilterOp } from 'firebase/firestore';

@Component({
  selector: 'app-stores',
  imports: [LoaderComponent, GoogleMapsModule, CommonModule, FormsModule, AutocompleteComponent],
  templateUrl: './stores.component.html',
  styleUrl: './stores.component.scss'
})
export class StoresComponent implements OnInit {

  public center: google.maps.LatLngLiteral = { lat: 14.614578380804662, lng: -90.50423833605728 };
  public zoom = 9;
  public markers: MapMarker[] = [];
  public loading: boolean = true;
  public currentStore: Store | null = null;
  public searchTerm: string = "";
  public departments: Department[] = departments;

  constructor(private generalService: GeneralService) { }

  ngOnInit(): void {
    this.getStores();
  }

  /**
   * Método que se ejecuta al seleccionar un departamento.
   * @param option Departamento seleccionado.
   */
  onDepartmentSelected(option: any): void {
    this.getStores(option.value);
    this.center = { lat: option.lat, lng: option.lng };
    this.zoom = 9;
  }

  /**
   * Borra el contenido del input y resetea la búsqueda.
   */
  clearSearch(): void {
    this.searchTerm = "";
    this.getStores();
    this.center = { lat: 14.614578380804662, lng: -90.50423833605728 };
    this.zoom = 9;
  }

  /**
   * Establece la tienda actual.
   * @param marker Marca de la tienda.
   */
  setCurrentStore(marker: any): void {
    this.currentStore = marker;
  }

  /**
   * Obtiene las tiendas según la dirección.
   *
   * @param department Departamento de la tienda.
   * */
  getStores(department: string = ""): void {
    let wheres: [string, WhereFilterOp, any][] = [];
    if (department) wheres.push(['Department', '==', department]);
    this.generalService.list('stores', wheres).then((res: any) => {
      console.log(res)
      this.markers = res.map((store: Store) => {
        return {
          ...store,
          position: { lat: store.Coordinates.Latitud, lng: store.Coordinates.Longitud },
          title: store.Store,
          icon: 'assets/icons/marker.svg'
        };
      });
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

  /**
   * Devuelve la URL de navegación para Waze a partir de las coordenadas de la tienda.
   * @param store Tienda seleccionada.
   */
  getWazeLink(store: Store | null): string {
    if (!store) return '';
    const lat = store.Coordinates.Latitud;
    const lng = store.Coordinates.Longitud;
    return `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
  }

  getGoogleMapsLink(store: Store | null): string {
    if (!store) return '';
    const lat = store.Coordinates.Latitud;
    const lng = store.Coordinates.Longitud;
    // Utilizamos la API de Google Maps para abrir la ubicación
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

}
