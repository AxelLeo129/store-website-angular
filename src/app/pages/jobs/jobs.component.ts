import { Component } from '@angular/core';
import { LoaderComponent } from '../../components/loader/loader.component';

@Component({
  selector: 'app-jobs',
  imports: [LoaderComponent],
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss'
})
export class JobsComponent {
  
  public email: string = "platiquemos@panadely.com";
  public emaill: string = "trabajaconnosotros@panadely.com";
  public loading: boolean = true;

  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.loading = false;
    }, 3000);
  }

}
