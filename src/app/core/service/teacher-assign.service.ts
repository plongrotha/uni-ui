import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { Teacher, TeacherSummary } from '../model/teacher.model';
import { environment } from '../environments/environment';
import { CourseSummary } from '../model/course.model';

@Injectable({
  providedIn: 'root',
})
export class TeacherAssignService {
  private assignURL = `${environment.BASE_URL}/teacher-course`;
  private teacherURL = `${environment.BASE_URL}/teachers`;
  private courseURL = `${environment.BASE_URL}/courses`;
  constructor(private http: HttpClient) {}

  getAllTeachers(): Observable<{ data: TeacherSummary[] }> {
    return this.http.get<{ data: TeacherSummary[] }>(this.teacherURL).pipe(
      map((response) => {
        return {
          data: response.data.map((teacher) => ({
            teacherId: teacher.teacherId,
            firstName: teacher.firstName,
            lastName: teacher.lastName,
          })),
        };
      }),
    );
  }

  getTeacherById(teacherId: number): Observable<{ data: TeacherSummary }> {
    return this.http
      .get<{ data: TeacherSummary }>(`${this.teacherURL}/${teacherId}`)
      .pipe(
        map((response) => {
          const teacher = response.data;
          return {
            data: {
              teacherId: teacher.teacherId,
              firstName: teacher.firstName,
              lastName: teacher.lastName,
            },
          };
        }),
      );
  }

  assignTeacherToCourse(teacherId: number, courseId: number): Observable<void> {
    return this.http.post<void>(
      `${this.assignURL}/assign?teacherId=${teacherId}&courseId=${courseId}`,
      null,
    );
  }

  getAllCourseSummary(): Observable<{ data: CourseSummary[] }> {
    return this.http.get<{ data: CourseSummary[] }>(this.courseURL).pipe(
      map((response) => {
        return {
          data: response.data.map((course) => ({
            courseId: course.courseId,
            courseName: course.courseName,
          })),
        };
      }),
    );
  }

  loanAllGender(): Observable<{ data: string[] }> {
    return this.http.get<{ data: string[] }>(`${this.teacherURL}/genders`);
  }

  removeTeacherFromCourse(
    teacherId: number,
    courseId: number,
  ): Observable<void> {
    return this.http.delete<void>(
      `${this.assignURL}/remove?teacherId=${teacherId}&courseId=${courseId}`,
    );
  }
}
