export interface Class {
  classId: number;
  className: string;
  departmentId: number;
  description: string;
}

export interface ClassRequest {
  className: string;
  departmentId: number;
  description: string;
}
