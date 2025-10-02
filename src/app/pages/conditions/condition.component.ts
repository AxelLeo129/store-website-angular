import { Component } from '@angular/core';
import { LoaderComponent } from '../../components/loader/loader.component';

@Component({
  selector: 'app-condition',
  imports: [LoaderComponent],
  templateUrl: './condition.component.html',
  styleUrl: './condition.component.scss'
})
export class ConditionComponent {

  public email: string = "platiquemos@panadely.com";
  public loading: boolean = true;
  
    constructor() { }
  
    ngOnInit(): void {
      setTimeout(() => {
        this.loading = false;
      }, 3000);
    }

}
