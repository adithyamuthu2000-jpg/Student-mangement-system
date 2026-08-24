import axios from 'axios';
import { Student, StudentFormData, DashboardStats, ApiResponse } from '../types';

// Axios instance with default configuration
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Helper for error message extraction
export const getErrorMessage = (error: any): string => {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected network error occurred. Please try again.';
};

// 1. Fetch all students with optional search & filters
export const fetchStudents = async (params?: {
  search?: string;
  department?: string;
  year?: string;
}): Promise<ApiResponse<Student[]>> => {
  const response = await api.get<ApiResponse<Student[]>>('/students', { params });
  return response.data;
};

// 2. Fetch single student by ID
export const fetchStudentById = async (id: string): Promise<ApiResponse<Student>> => {
  const response = await api.get<ApiResponse<Student>>(`/students/${id}`);
  return response.data;
};

// 3. Create a new student
export const createStudent = async (
  data: Partial<StudentFormData>
): Promise<ApiResponse<Student>> => {
  const response = await api.post<ApiResponse<Student>>('/students', data);
  return response.data;
};

// 4. Update an existing student
export const updateStudent = async (
  id: string,
  data: Partial<StudentFormData>
): Promise<ApiResponse<Student>> => {
  const response = await api.put<ApiResponse<Student>>(`/students/${id}`, data);
  return response.data;
};

// 5. Delete student by ID
export const deleteStudent = async (id: string): Promise<ApiResponse> => {
  const response = await api.delete<ApiResponse>(`/students/${id}`);
  return response.data;
};

// 6. Fetch dashboard statistics
export const fetchDashboardStats = async (): Promise<ApiResponse<DashboardStats>> => {
  const response = await api.get<ApiResponse<DashboardStats>>('/dashboard');
  return response.data;
};

// 7. Reset / re-seed sample data
export const resetSampleData = async (): Promise<ApiResponse<Student[]>> => {
  const response = await api.post<ApiResponse<Student[]>>('/students/seed/reset');
  return response.data;
};

// 8. Health check
export const checkHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
