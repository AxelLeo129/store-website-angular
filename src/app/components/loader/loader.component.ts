import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-loader',
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent implements OnInit, OnChanges {

  @Input() isLoading: boolean = false;
  public showLoader: boolean = false;
  private readonly minTime: number = 5000;
  private minTimePassed: boolean = false;

  public icons = [
    'assets/icons/croissant.png',
    'assets/icons/pandulce.png',
    'assets/icons/pastel.png',
    'assets/icons/pie.png',
    'assets/icons/ppastel.png'
  ];
  
  public currentIcon = 0;

  ngOnInit(): void {
    this.startIconRotation();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isLoading']) {
      if (this.isLoading) {
        this.startLoader();
      } else if (this.minTimePassed) {
        this.showLoader = false;
      }
    }
  }

  startLoader(): void {
    this.showLoader = true;
    this.minTimePassed = false;

    setTimeout(() => {
      this.minTimePassed = true;
      if (!this.isLoading) {
        this.showLoader = false;
      }
    }, this.minTime);
  }

  startIconRotation(): void {
    setInterval(() => {
      if (this.showLoader) {
        this.currentIcon = (this.currentIcon + 1) % this.icons.length;
      }
    }, 1000); // Cambia cada 500 ms
  }

}
