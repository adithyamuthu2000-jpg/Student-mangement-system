import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Pencil, AlertCircle } from 'lucide-react';
import StudentForm from '../components/StudentForm';
import { fetchStudentById, updateStudent, getErrorMessage } from '../services/api';
import { Student, StudentFormData } from '../types';

export const EditStudent: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    const loadStudentData = async () => {
      if (!id) return;
      setIsLoading(true);
      setFetchError(null);
      try {
        const response = await fetchStudentById(id);
        if (response.success && response.data) {
          setStudent(response.data);
        } else {
          setFetchError(response.message || 'Student not found');
        }
      } catch (err: any) {
        setFetchError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };

    loadStudentData();
  }, [id]);

  const handleFormSubmit = async (formData: StudentFormData) => {
    if (!id) return;
    setIsSubmitting(true);
    setServerError(null);
    try {
      const response = await updateStudent(id, formData);
      if (response.success) {
        navigate('/students', {
          state: { message: `Student "${formData.name}" updated successfully!` },
        });
      } else {
        setServerError(response.message || 'Failed to update student details.');
      }
    } catch (err: any) {
      setServerError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div id="edit-loading-state" className="max-w-4xl mx-auto p-12 text-center">
        <div className="inline-block w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">Loading student details for editing...</p>
      </div>
    );
  }

  if (fetchError || !student) {
    return (
      <div id="edit-error-state" className="max-w-4xl mx-auto p-8 bg-white rounded-xl border border-slate-200 text-center shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Student Record Not Found</h2>
        <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">{fetchError || 'Unable to locate student record.'}</p>
        <Link
          to="/students"
          className="inline-flex items-center space-x-2 mt-4 px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div id="edit-student-page" className="max-w-4xl mx-auto space-y-6">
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
            <Pencil className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center">
              <span className="w-1.5 h-4 bg-blue-500 rounded-full mr-2"></span>
              Edit Student: <span className="text-blue-600 ml-1.5">{student.name}</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Modify the student record and save changes to the database
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-200 font-mono">
          ID: #{student.studentId}
        </span>
      </div>

      {/* Form Component */}
      <StudentForm
        initialData={student}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
        isEditMode={true}
        serverError={serverError}
      />
    </div>
  );
};

export default EditStudent;
