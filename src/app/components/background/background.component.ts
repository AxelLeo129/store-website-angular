import { Component } from '@angular/core';
import { IconsComponent } from '../icons/icons.component';
import { ParallaxDirective } from '../../directives/parallax.directive';

@Component({
  selector: 'app-background',
  imports: [IconsComponent, ParallaxDirective],
  templateUrl: './background.component.html',
  styleUrl: './background.component.scss',
  standalone: true,
})
export class BackgroundComponent {}
