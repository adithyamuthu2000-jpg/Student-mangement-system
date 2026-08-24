import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  studentId: string;
  name: string;
  dateOfBirth?: Date;
  gender?: string;
  email: string;
  phone: string;
  address?: string;
  department: string;
  year: string;
  section: string;
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema: Schema = new Schema(
  {
    studentId: {
      type: String,
      required: [true, 'Student ID is required'],
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Full Name is required'],
      trim: true,
    },
    dateOfBirth: {
      type: Date,
      default: null,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'Prefer not to say', ''],
      default: '',
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    address: {
      type: String,
      default: '',
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: [
        'Computer Science',
        'Information Technology',
        'Electronics',
        'Electrical',
        'Mechanical',
        'Civil',
      ],
    },
    year: {
      type: String,
      required: [true, 'Year is required'],
      enum: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
    },
    section: {
      type: String,
      required: [true, 'Section is required'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent overwrite model error in dev HMR/reloads
export const Student: mongoose.Model<any> =
  (mongoose.models.Student as mongoose.Model<any>) ||
  mongoose.model('Student', studentSchema);
