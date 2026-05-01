import { Component, ViewChildren, QueryList, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../component/share/button/button.component';
import { SearchComponent } from '../../component/share/search/search.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assign-score',
  imports: [FormsModule, ButtonComponent, SearchComponent, CommonModule],
  templateUrl: './assign-score.component.html',
  styleUrl: './assign-score.component.css',
})
export class AssignScoreComponent {
  @ViewChildren('scoreInput') scoreInputs!: QueryList<
    ElementRef<HTMLInputElement>
  >;

  thead = [
    'Student ID',
    'Student Name',
    'Course',
    'Current Score',
    'Max Score',
    'Class',
    'Actions',
  ];

  students = [
    {
      id: 'STU001',
      name: 'John Doe',
      course: 'Data Structures',
      currentScore: 85,
      maxScore: 100,
      class: 'A1',
    },
    {
      id: 'STU002',
      name: 'Jane Smith',
      course: 'Calculus I',
      currentScore: 92,
      maxScore: 100,
      class: 'A2',
    },
    {
      id: 'STU003',
      name: 'Bob Johnson',
      course: 'Business Ethics',
      currentScore: 78,
      maxScore: 100,
      class: 'B1',
    },
    {
      id: 'STU004',
      name: 'Alice Brown',
      course: 'Computer Networks',
      currentScore: 88,
      maxScore: 100,
      class: 'B2',
    },
    {
      id: 'STU005',
      name: 'Charlie Wilson',
      course: 'Database Systems',
      currentScore: 91,
      maxScore: 100,
      class: 'C1',
    },
    {
      id: 'STU006',
      name: 'Diana Davis',
      course: 'Software Engineering',
      currentScore: 85,
      maxScore: 100,
      class: 'C2',
    },
    {
      id: 'STU007',
      name: 'Edward Miller',
      course: 'Web Development',
      currentScore: 76,
      maxScore: 100,
      class: 'D1',
    },
    {
      id: 'STU008',
      name: 'Fiona Garcia',
      course: 'Artificial Intelligence',
      currentScore: 94,
      maxScore: 100,
      class: 'D2',
    },
    {
      id: 'STU009',
      name: 'George Thompson',
      course: 'Cybersecurity',
      currentScore: 87,
      maxScore: 100,
      class: 'A1',
    },
    {
      id: 'STU010',
      name: 'Helen Rodriguez',
      course: 'Mobile Development',
      currentScore: 89,
      maxScore: 100,
      class: 'A2',
    },
    {
      id: 'STU011',
      name: 'Ian Martinez',
      course: 'Cloud Computing',
      currentScore: 82,
      maxScore: 100,
      class: 'B1',
    },
    {
      id: 'STU012',
      name: 'Julia Anderson',
      course: 'Data Science',
      currentScore: 96,
      maxScore: 100,
      class: 'B2',
    },
  ];

  onSearch(searchTerm: string) {
    console.log('Searching for:', searchTerm);
    // TODO: Implement search functionality
  }

  assignScore(studentId: string) {
    console.log('Assign score for student:', studentId);
    // TODO: Implement score assignment functionality
  }

  onScoreChange(studentId: string, newScore: number) {
    const student = this.students.find((s) => s.id === studentId);
    if (student) {
      student.currentScore = newScore;
      console.log('Updated score for', studentId, 'to', newScore);
    }
  }

  bulkAssign() {
    console.log('Bulk assign scores');
    // TODO: Implement bulk assignment functionality
  }

  getAverageScore(): number {
    const total = this.students.reduce(
      (sum, student) => sum + student.currentScore,
      0,
    );
    return Math.round(total / this.students.length);
  }

  getHighestScore(): number {
    return Math.max(...this.students.map((s) => s.currentScore));
  }

  onKeyDown(event: KeyboardEvent, studentId: string) {
    if (event.key === 'Enter') {
      event.preventDefault();
      const inputs = this.scoreInputs.toArray();
      const currentIndex = this.students.findIndex((s) => s.id === studentId);

      if (currentIndex >= 0 && currentIndex < inputs.length - 1) {
        const nextInput = inputs[currentIndex + 1];
        if (nextInput) {
          nextInput.nativeElement.focus();
        }
      }
    }
  }
}
