import { Component } from '@angular/core';
import { ButtonComponent } from '../../component/share/button/button.component';
import { SearchComponent } from '../../component/share/search/search.component';

@Component({
  selector: 'app-students',
  imports: [ButtonComponent, SearchComponent],
  templateUrl: './students.component.html',
  styleUrl: './students.component.css',
})
export class StudentsComponent {
  currentPage = 1;

  onSearch(searchTerm: string) {
    console.log('Searching for:', searchTerm);
    // TODO: Implement search functionality
  }

  addNewStudent() {
    console.log('Add new student clicked');
    // TODO: Implement add student functionality
  }

  editStudent(studentId: string) {
    console.log('Edit student:', studentId);
    // TODO: Implement edit student functionality
  }

  deleteStudent(studentId: string) {
    console.log('Delete student:', studentId);
    // TODO: Implement delete student functionality
  }

  goToPage(page: number) {
    if (page >= 1 && page <= 124) {
      this.currentPage = page;
      console.log('Go to page:', page);
      // TODO: Implement pagination functionality
    }
  }
}
