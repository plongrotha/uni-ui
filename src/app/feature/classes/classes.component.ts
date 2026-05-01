import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-classes',
  imports: [CommonModule],
  templateUrl: './classes.component.html',
  styleUrl: './classes.component.css',
})
export class ClassesComponent {
  classes = [
    {
      code: 'CS101-A',
      name: 'Introduction to Programming',
      course: 'Computer Science 101',
      instructor: 'Dr. John Smith',
      students: '35/40',
      status: 'Active',
    },
    {
      code: 'ENG201-B',
      name: 'Advanced Engineering',
      course: 'Engineering 201',
      instructor: 'Prof. Jane Doe',
      students: '28/35',
      status: 'Active',
    },
    {
      code: 'BUS301-C',
      name: 'Business Management',
      course: 'Business 301',
      instructor: 'Dr. Bob Johnson',
      students: '42/45',
      status: 'Upcoming',
    },
  ];

  selectedClass: any = null;
  activeTab: string = 'students';
}
