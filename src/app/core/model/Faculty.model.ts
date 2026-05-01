export interface Faculty {
  facultyId: number;
  facultyCode: string;
  facultyName: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface FacultyRequest {
  facultyCode: string;
  facultyName: string;
}
