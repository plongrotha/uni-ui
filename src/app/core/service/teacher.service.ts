import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { DepartmentRequest } from '../model/department.model';
import { environment } from '../environments/environment';
import {
  Teacher,
  TeacherCourseResponse,
  TeacherRequest,
  TeacherSummary,
} from '../model/teacher.model';

@Injectable({
  providedIn: 'root',
})
export class TeacherService {
  private TEACHER_URL = `${environment.BASE_URL}/teachers`;
  private DEPARTMENT_URL = `${environment.BASE_URL}/departments`;

  constructor(private http: HttpClient) {}

  getAllTeacher(): Observable<{ data: Teacher[] }> {
    return this.http.get<{ data: Teacher[] }>(`${this.TEACHER_URL}`);
  }

  createTeacher(teacherRequest: TeacherRequest): Observable<void> {
    return this.http.post<void>(`${this.TEACHER_URL}`, teacherRequest);
  }

  createDepartment(department: DepartmentRequest): Observable<void> {
    return this.http.post<void>(`${this.DEPARTMENT_URL}`, department);
  }

  getTeacherById(teacherId: number): Observable<{ data: Teacher }> {
    return this.http.get<{ data: Teacher }>(`${this.TEACHER_URL}/${teacherId}`);
  }

  deleteTeacherById(teacherId: number): Observable<void> {
    return this.http.delete<void>(`${this.TEACHER_URL}/${teacherId}`);
  }

  updateTeacher(
    teacherId: number,
    teacher: Partial<TeacherRequest>,
  ): Observable<void> {
    return this.http.put<void>(`${this.TEACHER_URL}/${teacherId}`, teacher);
  }

  getAllTeacherPageable(
    page: number,
    size: number,
    search?: string,
  ): Observable<{
    data: {
      content: Teacher[];
      totalElements: number;
      totalPages: number;
      number: number;
      size: number;
    };
  }> {
    let url = `${this.TEACHER_URL}/page?page=${page}&size=${size}`;
    if (search && search.trim()) {
      url += `&search=${encodeURIComponent(search.trim())}`;
    }
    return this.http.get<{
      data: {
        content: Teacher[];
        totalElements: number;
        totalPages: number;
        number: number;
        size: number;
      };
    }>(url);
  }

  totalTeacher(): Observable<{ data: number }> {
    return this.http
      .get<{ data: TeacherSummary[] }>(`${this.TEACHER_URL}`)
      .pipe(map((response) => ({ data: response.data.length })));
  }

  getTeacherByGender(gender: string): Observable<{ data: Teacher[] }> {
    return this.http.get<{ data: Teacher[] }>(
      `${this.TEACHER_URL}/by?gender=${encodeURIComponent(gender)}`,
    );
  }

  getAllTeacherCourse(teacherId: number): Observable<{
    data: TeacherCourseResponse;
  }> {
    return this.http.get<{
      data: TeacherCourseResponse;
    }>(`${this.TEACHER_URL}/${teacherId}/courses`);
  }

  uploadImage(file: File): Observable<{ data: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ data: string }>(
      'http://localhost:8080/api/v1/files/upload',
      formData,
    );
  }
}
