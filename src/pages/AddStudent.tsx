import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, UserPlus, GraduationCap } from 'lucide-react';
import StudentForm from '../components/StudentForm';
import { createStudent, getErrorMessage } from '../services/api';
import { StudentFormData } from '../types';

export const AddStudent: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleFormSubmit = async (formData: StudentFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      const response = await createStudent(formData);
      if (response.success) {
        // Redirect to students list with success state
        navigate('/students', {
          state: { message: `Student "${formData.name}" added successfully!` },
        });
      } else {
        setServerError(response.message || 'Failed to add student. Please verify all details.');
      }
    } catch (err: any) {
      setServerError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="add-student-page" className="max-w-4xl mx-auto space-y-6">
      {/* Top navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/students"
          id="back-to-students-btn"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Students Directory</span>
        </Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <UserPlus className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center">
              <span className="w-1.5 h-4 bg-blue-500 rounded-full mr-2"></span>
              Add New Student
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Fill out the required information to register a new college student
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 uppercase tracking-wider">
          Enrollment Form
        </span>
      </div>

      {/* Form Component */}
      <StudentForm
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
        serverError={serverError}
      />
    </div>
  );
};

export default AddStudent;
