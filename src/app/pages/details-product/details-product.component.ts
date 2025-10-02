import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Product } from '../../models/interfaces/products';
import { GeneralService } from '../../services/general.service';
import Swal from 'sweetalert2';
import { PricePipe } from '../../pipes/price.pipe';
import { faHouse, IconDefinition} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CarruselComponent } from "../../components/carrusel/carrusel.component";


@Component({
  selector: 'app-details-product',
  imports: [PricePipe, FontAwesomeModule, RouterModule, CarruselComponent],
  templateUrl: './details-product.component.html',
  styleUrl: './details-product.component.scss'
})
export class DetailsProductComponent implements OnInit {
[x: string]: any;
  public faHouse: IconDefinition = faHouse; 

  public loading: boolean = true;
  public product: Product = {
    id: '',
    name: '',
    price: 0,
    category: '',
    currentImage: '',
  };

  constructor(private route: ActivatedRoute, private generalService: GeneralService) {}

  ngOnInit(): void {
    const path: any = this.route.snapshot.params;
    this.getDetails(path.id);
  }

  onHover(): void {
    this.product.currentImage = this.product.sliceImage || this.product.img;
  }
  
  onLeave(): void {
    this.product.currentImage = this.product.img || 'assets/images/normal.png';
  }

  getDetails(id: string): void {
    this.generalService
      .getDocument('products', id)
      .then((response: any) => {
        this.product = response.data();
        this.product.currentImage = this.product.img;
      })
      .catch((error) => {
        console.error(error);
        Swal.fire({
          position: 'center',
          icon: 'error',
          title: 'Error al obtener los productos de panadería',
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .finally(() => {
        this.loading = false;
      });
  }
  

  onLoaderBannerFinished(): void {
    this['bannerLoading'] = false;
  }

  onLoaderCarousselFinished(): void {
    this['carousselLoading'] = false;
  }

}