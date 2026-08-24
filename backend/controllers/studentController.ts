import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Student } from '../models/Student';
import { sampleStudents, SampleStudent } from '../data/sampleStudents';

// In-memory data store fallback if MongoDB is not connected
interface MemoryStudent extends SampleStudent {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

let inMemoryStudents: MemoryStudent[] = sampleStudents.map((s, idx) => ({
  ...s,
  _id: `mem_${idx + 1}`,
  createdAt: new Date(Date.now() - (sampleStudents.length - idx) * 3600000 * 24).toISOString(),
  updatedAt: new Date(Date.now() - (sampleStudents.length - idx) * 3600000 * 24).toISOString(),
}));

const isDbConnected = () => mongoose.connection.readyState === 1;

// Validate email helper
const isValidEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

// Validate phone helper
const isValidPhone = (phone: string) => {
  const cleaned = phone.replace(/[\s\-\(\)\+]/g, '');
  return cleaned.length >= 7;
};

// 1. Get all students with optional search & filters
export const getAllStudents = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, department, year } = req.query;

    if (isDbConnected()) {
      let query: any = {};

      if (department && department !== 'All' && department !== 'All Departments') {
        query.department = department;
      }

      if (year && year !== 'All' && year !== 'All Years') {
        query.year = year;
      }

      if (search && typeof search === 'string' && search.trim() !== '') {
        const searchRegex = new RegExp(search.trim(), 'i');
        query.$or = [
          { name: searchRegex },
          { studentId: searchRegex },
          { email: searchRegex },
        ];
      }

      const students = await Student.find(query).sort({ createdAt: -1 });
      res.status(200).json({
        success: true,
        message: 'Students fetched successfully',
        data: students,
        total: students.length,
      });
      return;
    }

    // Fallback in-memory
    let filtered = [...inMemoryStudents];

    if (department && department !== 'All' && department !== 'All Departments') {
      filtered = filtered.filter((s) => s.department === department);
    }

    if (year && year !== 'All' && year !== 'All Years') {
      filtered = filtered.filter((s) => s.year === year);
    }

    if (search && typeof search === 'string' && search.trim() !== '') {
      const term = search.trim().toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(term) ||
          s.studentId.toLowerCase().includes(term) ||
          s.email.toLowerCase().includes(term)
      );
    }

    // Sort newest first
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    res.status(200).json({
      success: true,
      message: 'Students fetched successfully',
      data: filtered,
      total: filtered.length,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch students',
    });
  }
};

// 2. Get single student by ID
export const getStudentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      let student = null;
      if (mongoose.Types.ObjectId.isValid(id)) {
        student = await Student.findById(id);
      }
      if (!student) {
        student = await Student.findOne({ studentId: id });
      }

      if (!student) {
        res.status(404).json({
          success: false,
          message: 'Student not found',
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: student,
      });
      return;
    }

    // Fallback in-memory
    const student = inMemoryStudents.find((s) => s._id === id || s.studentId === id);

    if (!student) {
      res.status(404).json({
        success: false,
        message: 'Student not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get student details',
    });
  }
};

// 3. Create new student
export const createStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      studentId,
      name,
      dateOfBirth,
      gender,
      email,
      phone,
      address,
      department,
      year,
      section,
    } = req.body;

    // Field validations
    if (!studentId || !String(studentId).trim()) {
      res.status(400).json({ success: false, message: 'Student ID is required' });
      return;
    }
    if (!name || !String(name).trim()) {
      res.status(400).json({ success: false, message: 'Student Full Name is required' });
      return;
    }
    if (!email || !String(email).trim()) {
      res.status(400).json({ success: false, message: 'Email address is required' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ success: false, message: 'Please provide a valid email address' });
      return;
    }
    if (!phone || !String(phone).trim()) {
      res.status(400).json({ success: false, message: 'Phone number is required' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ success: false, message: 'Please provide a valid phone number' });
      return;
    }
    if (!department || !String(department).trim()) {
      res.status(400).json({ success: false, message: 'Department must be selected' });
      return;
    }
    if (!year || !String(year).trim()) {
      res.status(400).json({ success: false, message: 'Year must be selected' });
      return;
    }
    if (!section || !String(section).trim()) {
      res.status(400).json({ success: false, message: 'Section is required' });
      return;
    }

    const cleanStudentId = String(studentId).trim().toUpperCase();

    if (isDbConnected()) {
      // Check for duplicate studentId
      const existing = await Student.findOne({ studentId: cleanStudentId });
      if (existing) {
        res.status(400).json({
          success: false,
          message: `Student with ID "${cleanStudentId}" already exists. Student ID must be unique.`,
        });
        return;
      }

      const newStudent = new Student({
        studentId: cleanStudentId,
        name: String(name).trim(),
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        gender: gender || '',
        email: String(email).trim().toLowerCase(),
        phone: String(phone).trim(),
        address: address ? String(address).trim() : '',
        department: String(department).trim(),
        year: String(year).trim(),
        section: String(section).trim().toUpperCase(),
      });

      await newStudent.save();

      res.status(201).json({
        success: true,
        message: 'Student added successfully',
        data: newStudent,
      });
      return;
    }

    // In-memory fallback
    const duplicate = inMemoryStudents.find(
      (s) => s.studentId.toLowerCase() === cleanStudentId.toLowerCase()
    );
    if (duplicate) {
      res.status(400).json({
        success: false,
        message: `Student with ID "${cleanStudentId}" already exists. Student ID must be unique.`,
      });
      return;
    }

    const newStudent: MemoryStudent = {
      _id: `mem_${Date.now()}`,
      studentId: cleanStudentId,
      name: String(name).trim(),
      dateOfBirth: dateOfBirth || '',
      gender: gender || '',
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      address: address ? String(address).trim() : '',
      department: String(department).trim(),
      year: String(year).trim(),
      section: String(section).trim().toUpperCase(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    inMemoryStudents.unshift(newStudent);

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: newStudent,
    });
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(400).json({
        success: false,
        message: 'Student ID already exists. Please use a unique ID.',
      });
      return;
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to add student',
    });
  }
};

// 4. Update student
export const updateStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const {
      studentId,
      name,
      dateOfBirth,
      gender,
      email,
      phone,
      address,
      department,
      year,
      section,
    } = req.body;

    if (!name || !String(name).trim()) {
      res.status(400).json({ success: false, message: 'Student Full Name is required' });
      return;
    }
    if (!email || !String(email).trim()) {
      res.status(400).json({ success: false, message: 'Email address is required' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ success: false, message: 'Please provide a valid email address' });
      return;
    }
    if (!phone || !String(phone).trim()) {
      res.status(400).json({ success: false, message: 'Phone number is required' });
      return;
    }
    if (!department || !String(department).trim()) {
      res.status(400).json({ success: false, message: 'Department is required' });
      return;
    }
    if (!year || !String(year).trim()) {
      res.status(400).json({ success: false, message: 'Year is required' });
      return;
    }
    if (!section || !String(section).trim()) {
      res.status(400).json({ success: false, message: 'Section is required' });
      return;
    }

    if (isDbConnected()) {
      let student = null;
      if (mongoose.Types.ObjectId.isValid(id)) {
        student = await Student.findById(id);
      }
      if (!student) {
        student = await Student.findOne({ studentId: id });
      }

      if (!student) {
        res.status(404).json({ success: false, message: 'Student not found' });
        return;
      }

      // If studentId changed, check uniqueness
      if (studentId && studentId.trim().toUpperCase() !== student.studentId) {
        const checkDuplicate = await Student.findOne({
          studentId: studentId.trim().toUpperCase(),
        });
        if (checkDuplicate) {
          res.status(400).json({
            success: false,
            message: `Student ID "${studentId}" is already assigned to another student.`,
          });
          return;
        }
        student.studentId = studentId.trim().toUpperCase();
      }

      student.name = String(name).trim();
      student.dateOfBirth = dateOfBirth ? new Date(dateOfBirth) : null;
      student.gender = gender || '';
      student.email = String(email).trim().toLowerCase();
      student.phone = String(phone).trim();
      student.address = address ? String(address).trim() : '';
      student.department = String(department).trim();
      student.year = String(year).trim();
      student.section = String(section).trim().toUpperCase();

      await student.save();

      res.status(200).json({
        success: true,
        message: 'Student updated successfully',
        data: student,
      });
      return;
    }

    // In-memory fallback
    const index = inMemoryStudents.findIndex((s) => s._id === id || s.studentId === id);
    if (index === -1) {
      res.status(404).json({ success: false, message: 'Student not found' });
      return;
    }

    const current = inMemoryStudents[index];
    if (studentId && studentId.trim().toUpperCase() !== current.studentId) {
      const cleanId = studentId.trim().toUpperCase();
      const duplicate = inMemoryStudents.find(
        (s, idx) => idx !== index && s.studentId.toLowerCase() === cleanId.toLowerCase()
      );
      if (duplicate) {
        res.status(400).json({
          success: false,
          message: `Student ID "${studentId}" is already in use by another student.`,
        });
        return;
      }
      current.studentId = cleanId;
    }

    current.name = String(name).trim();
    current.dateOfBirth = dateOfBirth || '';
    current.gender = gender || '';
    current.email = String(email).trim().toLowerCase();
    current.phone = String(phone).trim();
    current.address = address ? String(address).trim() : '';
    current.department = String(department).trim();
    current.year = String(year).trim();
    current.section = String(section).trim().toUpperCase();
    current.updatedAt = new Date().toISOString();

    inMemoryStudents[index] = current;

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: current,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update student',
    });
  }
};

// 5. Delete student
export const deleteStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      let deleted = null;
      if (mongoose.Types.ObjectId.isValid(id)) {
        deleted = await Student.findByIdAndDelete(id);
      }
      if (!deleted) {
        deleted = await Student.findOneAndDelete({ studentId: id });
      }

      if (!deleted) {
        res.status(404).json({ success: false, message: 'Student not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Student deleted successfully',
      });
      return;
    }

    // In-memory fallback
    const index = inMemoryStudents.findIndex((s) => s._id === id || s.studentId === id);
    if (index === -1) {
      res.status(404).json({ success: false, message: 'Student not found' });
      return;
    }

    inMemoryStudents.splice(index, 1);

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete student',
    });
  }
};

// 6. Dashboard Statistics
export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
  try {
    if (isDbConnected()) {
      const totalStudents = await Student.countDocuments();
      const distinctDepts = await Student.distinct('department');
      const recentStudents = await Student.find().sort({ createdAt: -1 }).limit(5);

      // Department counts
      const depts = [
        'Computer Science',
        'Information Technology',
        'Electronics',
        'Electrical',
        'Mechanical',
        'Civil',
      ];
      const departmentStats: Record<string, number> = {};
      for (const d of depts) {
        departmentStats[d] = await Student.countDocuments({ department: d });
      }

      // Year counts
      const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
      const yearStats: Record<string, number> = {};
      for (const y of years) {
        yearStats[y] = await Student.countDocuments({ year: y });
      }

      res.status(200).json({
        success: true,
        data: {
          totalStudents,
          totalDepartments: distinctDepts.length || depts.length,
          recentStudents,
          departmentStats,
          yearStats,
        },
      });
      return;
    }

    // In-memory statistics
    const totalStudents = inMemoryStudents.length;
    const deptsSet = new Set(inMemoryStudents.map((s) => s.department));
    const recentStudents = [...inMemoryStudents]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    const depts = [
      'Computer Science',
      'Information Technology',
      'Electronics',
      'Electrical',
      'Mechanical',
      'Civil',
    ];
    const departmentStats: Record<string, number> = {};
    depts.forEach((d) => {
      departmentStats[d] = inMemoryStudents.filter((s) => s.department === d).length;
    });

    const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
    const yearStats: Record<string, number> = {};
    years.forEach((y) => {
      yearStats[y] = inMemoryStudents.filter((s) => s.year === y).length;
    });

    res.status(200).json({
      success: true,
      data: {
        totalStudents,
        totalDepartments: deptsSet.size || depts.length,
        recentStudents,
        departmentStats,
        yearStats,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch dashboard metrics',
    });
  }
};

// 7. Seed sample data
export const seedSampleData = async (req: Request, res: Response): Promise<void> => {
  try {
    if (isDbConnected()) {
      await Student.deleteMany({});
      const seeded = await Student.insertMany(
        sampleStudents.map((s) => ({
          ...s,
          dateOfBirth: s.dateOfBirth ? new Date(s.dateOfBirth) : null,
        }))
      );
      res.status(200).json({
        success: true,
        message: 'Database seeded with sample student records',
        data: seeded,
      });
      return;
    }

    inMemoryStudents = sampleStudents.map((s, idx) => ({
      ...s,
      _id: `mem_${idx + 1}`,
      createdAt: new Date(Date.now() - (sampleStudents.length - idx) * 3600000 * 24).toISOString(),
      updatedAt: new Date(Date.now() - (sampleStudents.length - idx) * 3600000 * 24).toISOString(),
    }));

    res.status(200).json({
      success: true,
      message: 'Reset to default 6 sample students',
      data: inMemoryStudents,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to seed sample data',
    });
  }
};
