import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { faSearch, IconDefinition, faBars, faArrowRight} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

/**
 * Componente de la barra de navegación.
 */
@Component({
  selector: 'app-navbar',
  imports: [CommonModule, FontAwesomeModule, RouterModule, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent { 

  public faSearch: IconDefinition = faSearch;
  public faBars: IconDefinition = faBars;
  public faArrowRight: IconDefinition = faArrowRight;
  public searchTerm: string = "";
  public isSearchOpen: boolean = true; // Estado del collapse
  public isOpen: boolean = false;
  @Output() searchEmit = new EventEmitter<string>();
  @ViewChild('menuRef') menuRef!: ElementRef<HTMLElement>;

  /**
   * Filtra los productos en tiempo real según el término de búsqueda.
   */
  filterProducts(): void {
    this.searchEmit.emit(this.searchTerm.toLowerCase());
  }
  
  openSidenav(): void {
    const menuElement = this.menuRef.nativeElement;

    if (!this.isOpen) {
      menuElement.classList.add('open');
    } else {
      menuElement.classList.remove('open');
    }

    this.isOpen = !this.isOpen;
  }

  closeSidenav(): void {
    const menuElement = this.menuRef.nativeElement;
    menuElement.classList.remove('open');
    this.isOpen = false;
  }
  
  /**
   * Alterna la visibilidad del buscador en formato de collapse.
   */
  toggleSearch(): void {
    this.isSearchOpen = !this.isSearchOpen;
  }

  /**
   * Borra el contenido del input y resetea la búsqueda.
   */
  clearSearch(): void {
    this.searchTerm = "";
    this.searchEmit.emit("");
  }

}
