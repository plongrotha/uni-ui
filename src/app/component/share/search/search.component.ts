import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent {
  @Input() placeholder: string = 'Search...';
  @Input() customClasses: string = '';

  @Output() search = new EventEmitter<string>();

  searchTerm: string = '';

  onSearchChange(event: any) {
    this.searchTerm = event.target.value;
    this.search.emit(this.searchTerm);
  }

  onKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.search.emit(this.searchTerm);
    }
  }
}
