import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Save,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  User,
  Mail,
  Phone,
  Building2,
  Calendar,
  Layers,
  MapPin,
} from 'lucide-react';
import { Student, StudentFormData } from '../types';

interface StudentFormProps {
  initialData?: Student | null;
  onSubmit: (formData: StudentFormData) => Promise<void>;
  isSubmitting: boolean;
  isEditMode?: boolean;
  serverError?: string | null;
}

export const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Electrical',
  'Mechanical',
  'Civil',
];

export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

export const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];

export const StudentForm: React.FC<StudentFormProps> = ({
  initialData,
  onSubmit,
  isSubmitting,
  isEditMode = false,
  serverError,
}) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<StudentFormData>({
    studentId: '',
    name: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    department: '',
    year: '',
    section: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (initialData) {
      // Format date for HTML date input YYYY-MM-DD
      let formattedDob = '';
      if (initialData.dateOfBirth) {
        const d = new Date(initialData.dateOfBirth);
        if (!isNaN(d.getTime())) {
          formattedDob = d.toISOString().split('T')[0];
        } else {
          formattedDob = String(initialData.dateOfBirth);
        }
      }

      setFormData({
        studentId: initialData.studentId || '',
        name: initialData.name || '',
        dateOfBirth: formattedDob,
        gender: initialData.gender || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        address: initialData.address || '',
        department: initialData.department || '',
        year: initialData.year || '',
        section: initialData.section || '',
      });
    }
  }, [initialData]);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'studentId':
        if (!value.trim()) return 'Student ID cannot be empty';
        if (value.trim().length < 2) return 'Student ID must be at least 2 characters';
        return '';
      case 'name':
        if (!value.trim()) return 'Student Full Name is required';
        return '';
      case 'email':
        if (!value.trim()) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          return 'Please enter a valid email address (e.g. name@college.edu)';
        }
        return '';
      case 'phone':
        if (!value.trim()) return 'Phone number is required';
        if (value.replace(/[\s\-\(\)\+]/g, '').length < 7) {
          return 'Please enter a valid phone number';
        }
        return '';
      case 'department':
        if (!value) return 'Please select a department';
        return '';
      case 'year':
        if (!value) return 'Please select an academic year';
        return '';
      case 'section':
        if (!value.trim()) return 'Section is required (e.g. A, B, or C)';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (touched[name]) {
      const errorMsg = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: errorMsg,
      }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all required fields
    const newErrors: { [key: string]: string } = {};
    const fieldsToValidate = [
      'studentId',
      'name',
      'email',
      'phone',
      'department',
      'year',
      'section',
    ];

    fieldsToValidate.forEach((field) => {
      const error = validateField(field, (formData as any)[field] || '');
      if (error) {
        newErrors[field] = error;
      }
    });

    setTouched(
      fieldsToValidate.reduce((acc, f) => ({ ...acc, [f]: true }), {})
    );
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // Scroll to top or first error
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    await onSubmit(formData);
  };

  return (
    <form
      id="student-management-form"
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6"
    >
      {/* Server error banner */}
      {serverError && (
        <div
          id="form-server-error-banner"
          className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start space-x-3 text-red-700 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Action Failed</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      {/* Section 1: Academic & Primary Info */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <span className="w-1.5 h-4 bg-blue-500 rounded-full mr-1"></span>
          <span>Academic & Identification Details</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          {/* Student ID */}
          <div>
            <label
              htmlFor="studentId"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Student ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="studentId"
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. STU1007"
              disabled={isEditMode || isSubmitting}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono transition-all focus:outline-hidden focus:ring-2 ${
                errors.studentId
                  ? 'border-red-400 bg-red-50/30 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              } ${isEditMode ? 'bg-slate-100 cursor-not-allowed text-slate-500' : 'bg-slate-50 focus:bg-white text-slate-800'}`}
            />
            {errors.studentId && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.studentId}
              </p>
            )}
            <p className="text-[11px] text-slate-400 mt-1">Unique student registration code</p>
          </div>

          {/* Department */}
          <div>
            <label
              htmlFor="department"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Department <span className="text-red-500">*</span>
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50 focus:bg-white text-slate-800 transition-all focus:outline-hidden focus:ring-2 ${
                errors.department
                  ? 'border-red-400 bg-red-50/30 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            >
              <option value="">-- Select Department --</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {errors.department && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.department}
              </p>
            )}
          </div>

          {/* Academic Year */}
          <div>
            <label
              htmlFor="year"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Academic Year <span className="text-red-500">*</span>
            </label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50 focus:bg-white text-slate-800 transition-all focus:outline-hidden focus:ring-2 ${
                errors.year
                  ? 'border-red-400 bg-red-50/30 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            >
              <option value="">-- Select Year --</option>
              {YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {errors.year && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.year}
              </p>
            )}
          </div>

          {/* Section */}
          <div>
            <label
              htmlFor="section"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Section <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. A or B"
              maxLength={4}
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50 focus:bg-white text-slate-800 uppercase transition-all focus:outline-hidden focus:ring-2 ${
                errors.section
                  ? 'border-red-400 bg-red-50/30 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
            {errors.section && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.section}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Section 2: Personal Information */}
      <div className="pt-3">
        <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <span className="w-1.5 h-4 bg-blue-500 rounded-full mr-1"></span>
          <span>Personal & Contact Information</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
          {/* Full Name */}
          <div className="sm:col-span-2">
            <label
              htmlFor="name"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. John Doe"
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50 focus:bg-white text-slate-800 transition-all focus:outline-hidden focus:ring-2 ${
                errors.name
                  ? 'border-red-400 bg-red-50/30 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
            {errors.name && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.name}
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label
              htmlFor="gender"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              disabled={isSubmitting}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 text-sm focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            >
              <option value="">-- Select Gender --</option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Date of Birth */}
          <div>
            <label
              htmlFor="dateOfBirth"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Date of Birth
            </label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              disabled={isSubmitting}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 text-sm focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. student@college.edu"
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50 focus:bg-white text-slate-800 transition-all focus:outline-hidden focus:ring-2 ${
                errors.email
                  ? 'border-red-400 bg-red-50/30 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. +1 (555) 000-0000"
              disabled={isSubmitting}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-slate-50 focus:bg-white text-slate-800 transition-all focus:outline-hidden focus:ring-2 ${
                errors.phone
                  ? 'border-red-400 bg-red-50/30 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
            {errors.phone && (
              <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.phone}
              </p>
            )}
          </div>

          {/* Address */}
          <div className="sm:col-span-2 lg:col-span-3">
            <label
              htmlFor="address"
              className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2"
            >
              Residential Address
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              value={formData.address}
              onChange={handleChange}
              placeholder="e.g. 123 College Ave, Campus Hall #4"
              disabled={isSubmitting}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 text-sm focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Form Action Buttons */}
      <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
        <Link
          to="/students"
          id="cancel-form-link"
          className="w-full sm:w-auto px-5 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
        >
          Cancel
        </Link>
        <button
          type="submit"
          id="submit-student-btn"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>{isEditMode ? 'Updating Student...' : 'Saving Student...'}</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Update Student Record' : 'Save Student Record'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
