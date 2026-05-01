import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherSummary } from '../../core/model/teacher.model';
import { Student } from '../../core/model/student.model';
import { Class } from '../../core/model/class.model';
import { TeacherAssignService } from '../../core/service/teacher-assign.service';
import { AlertComponentComponent } from '../../component/share/alert-component/alert-component.component';
import { catchError, map, of } from 'rxjs';
import { CourseSummary } from '../../core/model/course.model';

@Component({
  selector: 'app-assign',
  imports: [CommonModule, FormsModule, AlertComponentComponent],
  templateUrl: './assign.component.html',
  styleUrls: ['./assign.component.css'],
})
export class AssignComponent implements OnInit {
  ngOnInit(): void {
    this.teachers$.subscribe((teachers) => {
      this.teachers = teachers;
    });
    this.course$.subscribe((courses) => {
      this.courses = courses;
    });
  }
  private teacherAssignService = inject(TeacherAssignService);

  students: Student[] = [];
  classes: Class[] = [];

  selectedStudentId: number = 0;
  selectedClassId: number = 0;

  // teacher
  selectedTeacherId: number = 0;
  teacherName: string = '';
  teachers: TeacherSummary[] = [];
  // course
  selectedCourseId: number = 0;
  courses: CourseSummary[] = [];

  teachers$ = this.teacherAssignService.getAllTeachers().pipe(
    catchError(() => {
      return of({ data: [] as TeacherSummary[] });
    }),
    map((response) => {
      return response.data.sort((a, b) => a.lastName.localeCompare(b.lastName));
    }),
  );

  course$ = this.teacherAssignService.getAllCourseSummary().pipe(
    map((response) => {
      return response.data.sort((a, b) =>
        a.courseName.localeCompare(b.courseName),
      );
    }),
  );

  // confirmation dialog properties
  alertData = {
    show: false,
    type: 'success' as 'success' | 'error',
    message: '',
  };

  showAlert(type: 'success' | 'error', msg: string) {
    this.alertData = { show: true, type: type, message: msg };
    setTimeout(() => (this.alertData.show = false), 5000);
  }

  getTeacherName(teacherId: number): string {
    const teacher = this.teachers.find((t) => t.teacherId === teacherId);
    console.log(teacher?.firstName);
    return teacher ? `${teacher.firstName} ${teacher.lastName}` : 'Unknown';
  }

  onClickAssign(): void {
    if (this.alertData.show) {
      this.alertData.show = false;
    }
    this.assignTeacherToCourse();
  }

  assignTeacherToCourse(): void {
    this.teacherAssignService
      .assignTeacherToCourse(this.selectedTeacherId, this.selectedCourseId)
      .subscribe({
        next: () => {
          this.showAlert('success', `Teacher assigned to course successfully!`);
          this.selectedTeacherId = 0;
          this.selectedCourseId = 0;
        },
        error: (err) => {
          this.showAlert(
            'error',
            err.status == 409
              ? `Teacher ${this.getTeacherName(this.selectedTeacherId).toLocaleUpperCase()} is already assigned to this course`
              : 'An error occurred',
          );
        },
        complete: () => {},
      });
  }
}
