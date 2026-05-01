import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Class } from '../model/class.model';

@Injectable({
  providedIn: 'root',
})
export class ClassService {
  private classes: Class[] = [
    {
      classId: 1,
      className: 'Math 101',
      departmentId: 1,
      description: 'Basic Mathematics',
    },
    {
      classId: 2,
      className: 'Physics 101',
      departmentId: 2,
      description: 'Basic Physics',
    },
    // Add more mock data
  ];

  constructor() {}

  getClasses(): Observable<Class[]> {
    return of(this.classes);
  }
}
