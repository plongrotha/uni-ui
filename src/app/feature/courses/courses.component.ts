import { Component, HostListener, inject, OnDestroy } from '@angular/core';
import { CourseService } from '../../core/service/course.service';
import {
  AsyncPipe,
  CurrencyPipe,
  NgFor,
  NgIf,
  TitleCasePipe,
} from '@angular/common';
import { Course, CourseRequest } from '../../core/model/course.model';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../component/share/button/button.component';
import { AlertComponentComponent } from '../../component/share/alert-component/alert-component.component';
import { ConfirmationDialogComponent } from '../../component/share/confirmation-dialog/confirmation-dialog.component';
import { map, Subject, takeUntil } from 'rxjs';
import { TeacherCourseSummary } from '../../core/model/teacher.model';
@Component({
  selector: 'app-courses',
  imports: [
    NgFor,
    NgIf,
    AsyncPipe,
    FormsModule,
    ButtonComponent,
    AlertComponentComponent,
    CurrencyPipe,
    TitleCasePipe,
    ConfirmationDialogComponent,
  ],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css',
})
export class CoursesComponent implements OnDestroy {
  private courseService = inject(CourseService);

  constructor() {}

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  alertData = {
    show: false,
    type: 'success' as 'success' | 'error',
    message: '',
  };

  showAlert(type: 'success' | 'error', msg: string) {
    this.alertData = { show: true, type: type, message: msg };
    setTimeout(() => (this.alertData.show = false), 5000);
  }

  //
  isOpen = false;
  courses$ = this.courseService
    .getAllCourse()
    .pipe(
      map((course) =>
        course.data.sort((a, b) => a.courseName.localeCompare(b.courseName)),
      ),
    );

  isOpenDetail = false;
  selectedCourse: Course | null = null;

  // Update properties
  isOpenUpdate = false;
  courseUpdateRequest: CourseRequest = {
    courseCode: '',
    courseName: '',
    description: '',
    fee: 0,
  };
  courseUpdateId: number = 0;

  // Delete confirmation
  showDeleteDialog: boolean = false;
  courseToDelete: Course | null = null;
  teachers: TeacherCourseSummary[] = [];

  destroyed$ = new Subject<void>();

  onClickDetail(course: Course) {
    this.selectedCourse = course;
    this.isOpenDetail = true;
    this.courseService
      .getAllTeacherByCourseId(course.courseId)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: (response) => {
          this.teachers = response.data;
        },
        error: (err) => {
          console.error('Error fetching teachers for course:', err);
          this.showAlert(
            'error',
            'Failed to load instructors for this course. Please try again.',
          );
        },
      });
  }

  onClickCreate() {
    this.isOpen = true;
  }

  onClose(): void {
    this.isOpen = false;
    this.courseRequest = {
      courseCode: '',
      courseName: '',
      description: '',
      fee: 0,
    };
  }

  courseRequest: CourseRequest = {
    courseCode: '',
    courseName: '',
    description: '',
    fee: 0,
  };

  createCourse() {
    this.courseService.createCourse(this.courseRequest).subscribe({
      next: (response) => {
        console.log('Course created successfully:', response);
        this.courses$ = this.courseService
          .getAllCourse()
          .pipe(
            map((course) =>
              course.data.sort((a, b) =>
                b.courseName.localeCompare(a.courseName),
              ),
            ),
          );
        this.isOpen = false;
        this.showAlert('success', 'Course created successfully!');
        this.courseRequest = {
          courseCode: '',
          courseName: '',
          description: '',
          fee: 0,
        };
      },
      error: (err) => {
        this.showAlert('error', 'Failed to create course. Please try again.');
        console.error('Error creating course:', err);
      },
    });
  }

  onEditClick(course: Course): void {
    this.selectedCourse = course;
    this.courseUpdateId = course.courseId;
    this.courseUpdateRequest = {
      courseCode: course.courseCode,
      courseName: course.courseName,
      description: course.description,
      fee: course.fee,
    };
    this.isOpenUpdate = true;
  }

  onCloseUpdate(): void {
    this.isOpenUpdate = false;
    this.courseUpdateRequest = {
      courseCode: '',
      courseName: '',
      description: '',
      fee: 0,
    };
  }

  updateCourse(): void {
    this.courseService
      .updateCourse(this.courseUpdateId, this.courseUpdateRequest)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: (response) => {
          console.log('Course updated successfully:', response);
          this.courses$ = this.courseService
            .getAllCourse()
            .pipe(
              map((course) =>
                course.data.sort((a, b) =>
                  a.courseName.localeCompare(b.courseName),
                ),
              ),
            );
          this.isOpenUpdate = false;
          this.showAlert('success', 'Course updated successfully!');
        },
        error: (err) => {
          if (err == true) {
            this.alertData.show = false;
          }
          this.showAlert('error', 'Failed to update course. Please try again.');
          console.error('Error updating course:', err);
        },
      });
  }

  onDeleteClick(course: Course): void {
    this.courseToDelete = course;
    this.showDeleteDialog = true;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.showDeleteDialog) {
      this.showDeleteDialog = false;
    }
    if (this.isOpen) {
      this.onClose();
    }
    if (this.isOpenUpdate) {
      this.isOpenUpdate = false;
    }
  }

  @HostListener('document:keydown.escape')
  closeViewDetailModal(): void {
    this.isOpenDetail = false;
  }

  confirmDelete(): void {
    if (this.courseToDelete) {
      this.courseService
        .deleteCourse(this.courseToDelete.courseId)
        .pipe(takeUntil(this.destroyed$))
        .subscribe({
          next: () => {
            this.showAlert('success', 'Course deleted successfully!');
            this.showDeleteDialog = false;
            this.courseToDelete = null;
            this.courses$ = this.courseService
              .getAllCourse()
              .pipe(
                map((course) =>
                  course.data.sort((a, b) =>
                    b.courseName.localeCompare(a.courseName),
                  ),
                ),
              );
            console.log('Course deleted successfully');
          },
          error: (err) => {
            this.showAlert(
              'error',
              err.status === 409
                ? 'Cannot delete course because it has dependencies. Please remove them first.'
                : 'Failed to delete course. Please try again.',
            );
            this.showDeleteDialog = false;
            console.error('Error deleting course:', err);
          },
        });
    }
  }

  cancelDelete(): void {
    this.showDeleteDialog = false;
    this.courseToDelete = null;
  }

  typeSort = 'name-asc';

  sortCoursesByName(): void {
    this.courses$ = this.courseService.getAllCourse().pipe(
      takeUntil(this.destroyed$),
      map((course) => {
        if (this.typeSort === 'name-asc') {
          return course.data.sort((a, b) =>
            a.courseName.localeCompare(b.courseName),
          );
        } else if (this.typeSort === 'name-desc') {
          return course.data.sort((a, b) =>
            b.courseName.localeCompare(a.courseName),
          );
        } else if (this.typeSort === 'fee-asc') {
          return course.data.sort((a, b) => a.fee - b.fee);
        } else if (this.typeSort === 'fee-desc') {
          return course.data.sort((a, b) => b.fee - a.fee);
        }
        return course.data;
      }),
    );
  }
}
