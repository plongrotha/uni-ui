import { NgClass, NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-alert-component',
  imports: [NgIf, NgClass],
  templateUrl: './alert-component.component.html',
  styleUrl: './alert-component.component.css',
})
export class AlertComponentComponent {
  @Input() type: 'success' | 'error' = 'success';
  @Input() message: string = '';
  @Input() title: string = '';
  @Output() close = new EventEmitter<void>();

  get alertClass() {
    return this.type === 'success'
      ? 'bg-green-100 border-green-400 text-green-700'
      : 'bg-red-100 border-red-400 text-red-700';
  }

  get iconClass() {
    return this.type === 'success' ? 'text-green-500' : 'text-red-500';
  }
}
