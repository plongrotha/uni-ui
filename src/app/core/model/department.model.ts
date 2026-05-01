export interface Department {
  departmentId: number;
  facultyId: number;
  departmentName: string;
  facultyName: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface DepartmentSummary {
  departmentId: number;
  departmentName: string;
}
export interface DepartmentUpdateRequest {
  departmentName: string;
  description: string;
}

export interface DepartmentRequest {
  facultyId: number;
  departmentName: string;
  description: string;
}
