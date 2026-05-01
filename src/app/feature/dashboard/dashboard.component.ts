import { Component, inject, OnDestroy } from '@angular/core';
import { CourseService } from '../../core/service/course.service';
import { TeacherService } from '../../core/service/teacher.service';
import { catchError, of } from 'rxjs';
import { AsyncPipe, NgIf } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe, NgIf],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnDestroy {
  private courseService = inject(CourseService);
  private teacherService = inject(TeacherService);

  constructor() {}

  course$ = this.courseService.totalCourse().pipe(
    catchError(() => {
      return of({ data: 0 }); // Return 0 when connection fails
    }),
  );

  teacher$ = this.teacherService.totalTeacher().pipe(
    catchError(() => {
      return of({ data: 0 }); // Return 0 when connection fails
    }),
  );

  ngOnDestroy(): void {
    console.log('DashboardComponent destroyed');
  }
}
