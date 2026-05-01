import { CommonModule, NgFor, NgIf } from '@angular/common';
import {
  Component,
  HostListener,
  inject,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../component/share/button/button.component';
import { SharedModalComponentComponent } from '../../component/share/shared-modal-component/shared-modal-component.component';
import { ConfirmationDialogComponent } from '../../component/share/confirmation-dialog/confirmation-dialog.component';
import { AlertComponentComponent } from '../../component/share/alert-component/alert-component.component';
import { Subject, takeUntil } from 'rxjs';
import { TeacherService } from '../../core/service/teacher.service';
import {
  Gender,
  Teacher,
  TeacherRequest,
} from '../../core/model/teacher.model';

@Component({
  selector: 'app-teacher',
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    ButtonComponent,
    ConfirmationDialogComponent,
    AlertComponentComponent,
    NgFor,
    NgIf,
  ],
  templateUrl: './teacher.component.html',
  styleUrl: './teacher.component.css',
})
export class TeacherComponent implements OnInit, OnDestroy {
  ngOnInit(): void {
    this.getAllTeachers();
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }
  }

  private destroy$ = new Subject<void>();
  // teacher properties
  teacher: Teacher[] = [];
  teacherFilter: Teacher[] = [];
  searchTerm: string = '';
  selectedGender: string = ''; // Store selected gender for filtering

  // Pagination properties
  currentPage: number = 0;
  pageSize: number = 9;
  totalElements: number = 0;
  totalPages: number = 0;
  currentSearchTerm: string = ''; // Store current search term for pagination

  // request body for create teacher
  teacherRequest: TeacherRequest = {
    firstName: '',
    lastName: '',
    gender: '',
    position: '',
    dob: '',
    address: '',
    email: '',
    imageUrl: '',
    phone: '',
  };

  // update teacher properties
  teacherUpdateId: number = 0;
  teacherUpdateRequest: TeacherRequest = {
    firstName: '',
    lastName: '',
    gender: '',
    position: '',
    dob: '',
    address: '',
    email: '',
    phone: '',
    imageUrl: '',
  };
  isShowUpdateForm: boolean = false;
  updateFields = [
    {
      label: 'teacher Code',
      key: 'teacherCode',
      placeholder: 'Enter code',
      type: 'text',
    },
    {
      label: 'teacher Name',
      key: 'teacherName',
      placeholder: 'Enter name',
      type: 'text',
    },
  ];

  private teacherService = inject(TeacherService);
  private router = inject(Router);
  private searchTimeout: any;

  // detail view properties
  showDetailView = false;

  // confirmation dialog properties
  showDeleteDialog: boolean = false;
  teacherToDelete: Teacher | null = null;
  alertData = {
    show: false,
    type: 'success' as 'success' | 'error',
    message: '',
  };

  // Dialog properties
  teacherFields = [
    {
      label: 'teacher Code',
      key: 'teacherCode',
      placeholder: 'Enter code',
      type: 'text',
    },
    {
      label: 'teacher Name',
      key: 'teacherName',
      placeholder: 'Enter name',
      type: 'text',
    },
  ];
  showModal = false;

  showAlert(type: 'success' | 'error', msg: string) {
    this.alertData = { show: true, type: type, message: msg };
    setTimeout(() => (this.alertData.show = false), 5000);
  }

  onEditClick(teacher: Teacher): void {
    this.teacherUpdateId = teacher.teacherId;
    this.teacherUpdateRequest = { ...teacher };
    this.isShowUpdateForm = true;
  }

  onCencelUpdate(): void {
    this.isShowUpdateForm = false;
    this.teacherUpdateRequest = {
      firstName: '',
      lastName: '',
      gender: '',
      position: '',
      dob: '',
      address: '',
      email: '',
      phone: '',
      imageUrl: '',
    };
  }

  handleUpdateSave(data: Event) {
    this.teacherService
      .updateTeacher(this.teacherUpdateId, this.teacherUpdateRequest)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.showAlert('success', 'Teacher updated successfully!');
          this.getAllTeachers();
          this.isShowUpdateForm = false;
        },
        error: (error) => {
          console.error(error);
          this.isShowUpdateForm = false;
          this.showAlert(
            'error',
            'Failed to update teacher. Please try again.',
          );
        },
      });
  }

  confirmDelete(): void {
    if (this.teacherToDelete) {
      this.teacherService
        .deleteTeacherById(this.teacherToDelete.teacherId)
        .subscribe({
          next: () => {
            this.showAlert('success', 'teacher deleted successfully!');
            this.showDeleteDialog = false;
            this.teacherToDelete = null;
            this.getAllTeachers();
          },
          error: (err) => {
            this.showAlert(
              'error',
              err.status === 409
                ? 'Cannot delete teacher because it has assigned departments. Please remove or reassign those departments first.'
                : 'An unexpected error occurred. Please try again.',
            );
            this.showDeleteDialog = false;
            console.error(err);
          },
        });
    }
  }

  onDeleteClick(teacher: Teacher): void {
    this.teacherToDelete = teacher;
    this.showDeleteDialog = true;
  }
  cancelDelete(): void {
    this.showDeleteDialog = false;
    this.teacherToDelete = null;
  }

  clickCreateTeacher(): void {
    this.isOpenCreateModal = true;
  }

  handleSave() {
    this.teacherService.createTeacher(this.teacherRequest).subscribe({
      next: () => {
        this.showAlert('success', 'teacher created successfully!');
        // this.showModal = false;
        this.teacherRequest = {
          firstName: '',
          lastName: '',
          gender: '',
          dob: '',
          position: '',
          address: '',
          email: '',
          phone: '',
          imageUrl: '',
        };
        this.getAllTeachers();
      },
      error: (error) => {
        this.showAlert('error', 'Failed to create teacher. Please try again.');
        this.showModal = false;
        console.error(error);
      },
    });
  }

  onAddteacherCancel() {
    this.showModal = false;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey() {
    if (this.showModal) {
      this.onAddteacherCancel();
    }
    this.isShowUpdateForm = false;
  }

  getAllTeachers(): void {
    this.teacherService
      .getAllTeacherPageable(
        this.currentPage,
        this.pageSize,
        this.currentSearchTerm,
      )
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.teacher = response.data.content;
          this.filterByGender();
          this.totalElements = response.data.totalElements;
          this.totalPages = response.data.totalPages;
        },
        error: (error) => {
          console.error(error);
        },
      });
  }

  filterByGender(): void {
    if (this.selectedGender && this.selectedGender !== '') {
      this.teacherFilter = this.teacher.filter(
        (teacher) => teacher.gender === this.selectedGender,
      );
    } else {
      this.teacherFilter = this.teacher;
    }
  }

  onGenderChange(): void {
    this.filterByGender();
  }

  searchteacher(): void {
    if (this.searchTimeout) {
      clearTimeout(this.searchTimeout);
    }

    // Debounce search by 300ms
    this.searchTimeout = setTimeout(() => {
      const term = this.searchTerm.trim();

      // Update search term and reset to first page
      this.currentSearchTerm = term;
      this.currentPage = 0;

      // Fetch data with search term
      this.getAllTeachers();
    }, 300);
  }

  // Pagination methods
  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.getAllTeachers();
    }
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.getAllTeachers();
    }
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPage = page;
      this.getAllTeachers();
    }
  }

  changePageSize(size: number): void {
    this.pageSize = Number(size); // Ensure it's a number
    this.currentPage = 0; // Reset to first page
    this.getAllTeachers();
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    if (this.totalPages <= 0) return pages;

    const startPage = Math.max(0, this.currentPage - 2);
    const endPage = Math.min(this.totalPages - 1, this.currentPage + 2);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }

  getStartIndex(): number {
    return this.totalElements > 0 ? this.currentPage * this.pageSize + 1 : 0;
  }

  getEndIndex(): number {
    return Math.min((this.currentPage + 1) * this.pageSize, this.totalElements);
  }

  viewteacherDetails(teacherId: number): void {
    this.router.navigate(['/teacher', teacherId]);
  }

  selectGender: string = '';

  getTeacherByGender(): void {
    this.teacherService
      .getTeacherByGender(this.selectGender)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.teacher = response.data;
          this.teacherFilter = response.data;
        },
        error: (error) => {
          console.error(error);
        },
      });
  }
  genders = Object.values(Gender);
  isOpenCreateModal: boolean = false;
  onCreateTeacher(): void {}
}
