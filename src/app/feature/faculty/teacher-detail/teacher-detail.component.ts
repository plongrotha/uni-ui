import {
  Component,
  HostListener,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  Department,
  DepartmentRequest,
  DepartmentUpdateRequest,
} from '../../../core/model/department.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../component/share/button/button.component';
import { ConfirmationDialogComponent } from '../../../component/share/confirmation-dialog/confirmation-dialog.component';
import { SharedModalComponentComponent } from '../../../component/share/shared-modal-component/shared-modal-component.component';
import { AlertComponentComponent } from '../../../component/share/alert-component/alert-component.component';
import { Subject, takeUntil } from 'rxjs';
import { TeacherService } from '../../../core/service/teacher.service';
import {
  Teacher,
  TeacherCourseResponse,
} from '../../../core/model/teacher.model';
import { TeacherAssignService } from '../../../core/service/teacher-assign.service';

@Component({
  standalone: true,
  selector: 'app-faculty-detail',
  imports: [
    CommonModule,
    FormsModule,
    ButtonComponent,
    ConfirmationDialogComponent,
    AlertComponentComponent,
  ],
  templateUrl: './teacher-detail.component.html',
  styleUrl: './teacher-detail.component.css',
})
export class TeacherDetailComponent implements OnInit, OnDestroy {
  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.teacherId = +params['id'];

      this.teacherService
        .getTeacherById(this.teacherId)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (res) => {
            this.selectedTeacher = res.data;
          },
          error: (err) => console.error(err),
        });

      // Call after teacherId is set
      this.getTeacherCourses();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  //  injecting services
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  constructor(private teacherService: TeacherService) {}
  private destroy$ = new Subject<void>();

  // dialog
  showRemoveDialog: boolean = false;
  departmentToDelete: Department | null = null;

  // update department
  departmentUpdateId: number = 0;
  departmentUpdateRequest: DepartmentUpdateRequest = {
    departmentName: '',
    description: '',
  };
  showUpdateForm: boolean = false;
  updateFields = [
    {
      label: 'Department Name',
      key: 'departmentName',
      placeholder: 'Enter department name',
      type: 'text',
    },
    {
      label: 'Description',
      key: 'description',
      placeholder: 'Enter description',
      type: 'text',
    },
  ];

  alertData = {
    show: false,
    type: 'success' as 'success' | 'error',
    message: '',
  };

  showAlert(type: 'success' | 'error', msg: string) {
    this.alertData = { show: true, type: type, message: msg };
    setTimeout(() => (this.alertData.show = false), 3000);
  }

  searchTerm: string = '';

  // selected faculty
  selectedTeacher: Teacher = {} as Teacher;
  teacherId: number = 0;

  // department create
  showCreateForm: boolean = false;
  departmentCreateRequest: DepartmentRequest = {
    facultyId: 0,
    departmentName: '',
    description: '',
  };
  createFields = [
    {
      label: 'Department Name',
      key: 'departmentName',
      placeholder: 'Enter department name',
      type: 'text',
    },
    {
      label: 'Description',
      key: 'description',
      placeholder: 'Enter description',
      type: 'text',
    },
  ];
  onCreate(): void {
    this.departmentCreateRequest.facultyId = this.teacherId;
    this.showCreateForm = true;
  }

  goBack(): void {
    this.router.navigate(['/teacher']);
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    history.back();
  }

  teacherCourse: TeacherCourseResponse | null = null;

  getTeacherCourses(): void {
    this.teacherService.getAllTeacherCourse(this.teacherId).subscribe({
      next: (res) => {
        console.log('Teacher courses fetched successfully:', res);
        console.log(res.data.courses);
        this.teacherCourse = res.data;
      },
      error: (err) => {
        console.error('Error fetching teacher courses:', err);
      },
    });
  }

  private teacherAssignService = inject(TeacherAssignService);

  selectCourseId: number = 0;

  onClickRemove(courseId: number): void {
    this.showRemoveDialog = true;
    this.selectCourseId = courseId;
    console.log('Selected course ID for removal:', this.selectCourseId);
  }

  cancelRemove(): void {
    this.showRemoveDialog = false;
  }

  confirmRemove(): void {
    this.teacherAssignService
      .removeTeacherFromCourse(this.teacherId, this.selectCourseId)
      .subscribe({
        next: () => {
          this.showRemoveDialog = false;
          this.getTeacherCourses();
          this.showAlert('success', 'Course removed successfully.');
        },
        error: (err) => {
          this.showAlert('error', 'Failed to remove course. Please try again.');
          console.error('Error removing course from teacher:', err);
        },
      });
  }

  removeCourseFromTeacher(courseId: number): void {}
}
