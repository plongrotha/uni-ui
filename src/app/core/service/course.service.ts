import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { map, Observable } from 'rxjs';
import { Course, CourseRequest } from '../model/course.model';
import { HttpClient } from '@angular/common/http';
import { TeacherCourseSummary } from '../model/teacher.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  constructor(private http: HttpClient) {}

  private COURSE_URL = `${environment.BASE_URL}/courses`;
  private TEACHER_COURSE_URL = `${environment.BASE_URL}/teacher-course`;

  getAllCourse(): Observable<{ data: Course[] }> {
    return this.http.get<{ data: Course[] }>(this.COURSE_URL);
  }

  totalCourse(): Observable<{ data: number }> {
    return this.http.get<{ data: Course[] }>(`${this.COURSE_URL}`).pipe(
      map((response) => {
        return { data: response.data.length };
      }),
    );
  }

  createCourse(request: CourseRequest): Observable<{ data: Course }> {
    return this.http.post<{ data: Course }>(this.COURSE_URL, request);
  }

  updateCourse(id: number, request: CourseRequest): Observable<void> {
    return this.http.put<void>(`${this.COURSE_URL}/${id}`, request);
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.COURSE_URL}/${id}`);
  }

  getAllTeacherByCourseId(
    courseId: number,
  ): Observable<{ data: TeacherCourseSummary[] }> {
    return this.http
      .get<{
        data: TeacherCourseSummary[];
      }>(`${this.TEACHER_COURSE_URL}/teachers?courseId=${courseId}`)
      .pipe(
        map((response) => {
          return {
            data: response.data.map((teacher) => ({
              teacherId: teacher.teacherId,
              firstName: teacher.firstName,
              lastName: teacher.lastName,
              position: teacher.position,
            })),
          };
        }),
      );
  }
}
