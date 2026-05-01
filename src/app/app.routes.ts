import { Routes } from '@angular/router';
import { MasterLayoutComponent } from './layout/master-layout/master-layout.component';
import { DashboardComponent } from './feature/dashboard/dashboard.component';
import { StudentsComponent } from './feature/students/students.component';
import { AssignScoreComponent } from './feature/assign-score/assign-score.component';
import { AssignComponent } from './feature/assign/assign.component';
import { CoursesComponent } from './feature/courses/courses.component';
import { ClassesComponent } from './feature/classes/classes.component';
import { ReportsComponent } from './feature/reports/reports.component';
import { SettingsComponent } from './feature/settings/settings.component';
import { TeacherComponent } from './feature/faculty/teacher.component';
import { TeacherDetailComponent } from './feature/faculty/teacher-detail/teacher-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: MasterLayoutComponent,
    children: [
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'students', component: StudentsComponent },
      { path: 'assign-score', component: AssignScoreComponent },
      { path: 'assign', component: AssignComponent },
      { path: 'courses', component: CoursesComponent },
      { path: 'classes', component: ClassesComponent },
      { path: 'teacher', component: TeacherComponent },
      { path: 'teacher/:id', component: TeacherDetailComponent },
      { path: 'reports', component: ReportsComponent },
      { path: 'settings', component: SettingsComponent },
    ],
  },
];
