export interface SampleStudent {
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

export const sampleStudents: SampleStudent[] = [
  {
    studentId: 'STU1001',
    name: 'Aarav Sharma',
    dateOfBirth: '2004-05-14',
    gender: 'Male',
    email: 'aarav.sharma@college.edu',
    phone: '+1 (555) 234-5678',
    address: '742 Evergreen Terrace, North Campus',
    department: 'Computer Science',
    year: '2nd Year',
    section: 'A',
  },
  {
    studentId: 'STU1002',
    name: 'Sophia Patel',
    dateOfBirth: '2003-08-22',
    gender: 'Female',
    email: 'sophia.patel@college.edu',
    phone: '+1 (555) 345-6789',
    address: '108 University Ave, West Wing',
    department: 'Information Technology',
    year: '3rd Year',
    section: 'B',
  },
  {
    studentId: 'STU1003',
    name: 'Marcus Vance',
    dateOfBirth: '2005-01-19',
    gender: 'Male',
    email: 'marcus.vance@college.edu',
    phone: '+1 (555) 456-7890',
    address: '45 Oak Ridge Lane, Suite 302',
    department: 'Electronics',
    year: '1st Year',
    section: 'A',
  },
  {
    studentId: 'STU1004',
    name: 'Elena Rostova',
    dateOfBirth: '2002-11-03',
    gender: 'Female',
    email: 'elena.rostova@college.edu',
    phone: '+1 (555) 567-8901',
    address: '12 College Green, Apt 4B',
    department: 'Mechanical',
    year: '4th Year',
    section: 'C',
  },
  {
    studentId: 'STU1005',
    name: 'Devon Lee',
    dateOfBirth: '2004-03-30',
    gender: 'Male',
    email: 'devon.lee@college.edu',
    phone: '+1 (555) 678-9012',
    address: '88 Innovation Boulevard',
    department: 'Civil',
    year: '2nd Year',
    section: 'B',
  },
  {
    studentId: 'STU1006',
    name: 'Priya Sundaram',
    dateOfBirth: '2003-09-15',
    gender: 'Female',
    email: 'priya.sundaram@college.edu',
    phone: '+1 (555) 789-0123',
    address: '52 Elmwood Street',
    department: 'Electrical',
    year: '3rd Year',
    section: 'A',
  },
];
