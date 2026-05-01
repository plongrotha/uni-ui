import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-class-list',
  imports: [CommonModule],
  templateUrl: './class-list.component.html',
  styleUrls: ['./class-list.component.css'],
})
export class ClassListComponent {
  classes = [
    { name: 'A1', studentCount: 2 },
    { name: 'A2', studentCount: 2 },
    { name: 'B1', studentCount: 2 },
    { name: 'B2', studentCount: 2 },
    { name: 'C1', studentCount: 1 },
    { name: 'C2', studentCount: 1 },
    { name: 'D1', studentCount: 1 },
    { name: 'D2', studentCount: 1 },
  ];
}
