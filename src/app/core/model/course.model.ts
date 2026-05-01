export interface Course {
  courseId: number;
  courseCode: string;
  courseName: string;
  description: string;
  credits: number;
  fee: number;
  createdAt: string;
  updatedAt: string;
}

export interface CourseSummary {
  courseId: number;
  courseName: string;
}

export interface CourseRequest {
  courseCode: string;
  courseName: string;
  description: string;
  fee: number;
}
