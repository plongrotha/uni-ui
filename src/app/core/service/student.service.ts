import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Student } from '../model/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [
    {
      studentId: 1,
      studentName: 'Alice Johnson',
      email: 'alice@example.com',
      status: 'Active',
    },
    {
      studentId: 2,
      studentName: 'Bob Wilson',
      email: 'bob@example.com',
      status: 'Active',
    },
    // Add more mock data
  ];

  constructor() {}

  getStudents(): Observable<Student[]> {
    return of(this.students);
  }

  assignStudentToClass(studentId: number, classId: number): Observable<any> {
    const student = this.students.find((s) => s.studentId === studentId);
    if (student) {
      student.classId = classId;
    }
    return of({ success: true });
  }
}
