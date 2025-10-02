import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Option } from '../../models/interfaces/autocomplete';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-autocomplete',
  imports: [FormsModule],
  templateUrl: './autocomplete.component.html',
  styleUrl: './autocomplete.component.scss'
})
export class AutocompleteComponent {

  @Input() options: Option[] = [];
  @Input() placeholder: string = 'Buscar...';
  @Input() model: string = '';
  @Output() modelChange = new EventEmitter<string>();
  @Output() selectOption = new EventEmitter<Option>();

  protected showSuggestions: boolean = false;
  protected filtered: Option[] = [];

  onInputChange(term: string): void {
    this.model = term;
    this.modelChange.emit(this.model);
    this.filtered = this.options.filter(opt =>
      opt.name.toLowerCase().includes(term.toLowerCase())
    );
    this.showSuggestions = true;
  }

  onSelect(option: Option): void {
    this.model = option.name;
    this.modelChange.emit(this.model);
    this.selectOption.emit(option);
    this.showSuggestions = false;
  }

  onBlur(): void {
    setTimeout(() => (this.showSuggestions = false), 150);
  }
}
