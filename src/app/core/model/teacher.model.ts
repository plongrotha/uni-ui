import { Course, CourseSummary } from './course.model';

export interface Teacher {
  teacherId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  address: string;
  gender: string;
  dob: string;
  age: number;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeacherSummary {
  teacherId: number;
  firstName: string;
  lastName: string;
}

export interface TeacherCourseSummary {
  teacherId: number;
  firstName: string;
  lastName: string;
  position: string;
}
export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}
export interface TeacherRequest {
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  position: string;
  address: string;
  email: string;
  phone: string;
  imageUrl: string;
}

export interface TeacherCourseResponse {
  teacherId: number;
  firstName: string;
  lastName: string;
  courses: CourseSummary[];
}

export interface TeacherSubjectAssignment {
  teacherId: number;
  subjectId: number;
}

export interface TeacherDepartmentAssignment {
  teacherId: number;
  departmentId: number;
}
