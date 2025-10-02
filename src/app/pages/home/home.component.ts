import { Component } from '@angular/core';
import { CarruselComponent } from '../../components/carrusel/carrusel.component';
import { BannerComponent } from '../../components/banner/banner.component';
import { BackgroundComponent } from '../../components/background/background.component';
import { LoaderComponent } from '../../components/loader/loader.component';

@Component({
  selector: 'app-home',
  imports: [CarruselComponent, BannerComponent, BackgroundComponent, LoaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  public bannerLoading: boolean = true;
  public carousselLoading: boolean = true;

  constructor() { }

  onLoaderBannerFinished(): void {
    this.bannerLoading = false;
  }

  onLoaderCarousselFinished(): void {
    this.carousselLoading = false;
  }

}
