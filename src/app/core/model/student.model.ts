export interface Student {
  studentId: number;
  studentName: string;
  classId?: number; // optional, assigned class
  email: string;
  status: string;
}

export interface StudentRequest {
  studentName: string;
  email: string;
}
