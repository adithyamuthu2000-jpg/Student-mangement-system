export interface Student {
  _id?: string;
  id?: string;
  studentId: string;
  name: string;
  dateOfBirth?: string;
  gender?: string;
  email: string;
  phone: string;
  address?: string;
  department: string;
  year: string;
  section: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface StudentFormData {
  studentId: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  department: string;
  year: string;
  section: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalDepartments: number;
  recentStudents: Student[];
  departmentStats?: { [department: string]: number };
  yearStats?: { [year: string]: number };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  total?: number;
}
