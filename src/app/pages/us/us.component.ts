import { Component, OnInit } from '@angular/core';
import { LoaderComponent } from '../../components/loader/loader.component';
import { BannerComponent } from '../../components/banner/banner.component';
import { faHandshake, IconDefinition, faBalanceScale, faStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-us',
  imports: [LoaderComponent, BannerComponent, FontAwesomeModule],
  templateUrl: './us.component.html',
  styleUrl: './us.component.scss'
})
export class UsComponent implements OnInit {

  public loading: boolean = true;
  public bannerLoading: boolean = true;
  public faHandshake: IconDefinition = faHandshake;
  public faBalanceScale: IconDefinition = faBalanceScale;
  public faStar: IconDefinition = faStar;

  constructor() { }

  onLoaderBannerFinished(): void {
    this.bannerLoading = false;
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.loading = false;
    }, 3000);
  }

}
