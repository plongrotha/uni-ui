import { NgForOf, NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-shared-modal-component',
  imports: [NgIf, NgForOf, FormsModule, ButtonComponent],
  templateUrl: './shared-modal-component.component.html',
  styleUrl: './shared-modal-component.component.css',
})
export class SharedModalComponentComponent {
  @Input() title: string = 'Form Title';
  @Input() showModal: boolean = false;

  // The data object being edited
  @Input() model: any = {};

  // Configuration for fields
  @Input() fields: {
    label: string;
    key: string;
    placeholder: string;
    type: string;
  }[] = [];

  @Output() onSave = new EventEmitter<any>();
  @Output() onClose = new EventEmitter<void>();

  submit() {
    this.onSave.emit(this.model);
  }

  cancel() {
    this.onClose.emit();
  }
}
