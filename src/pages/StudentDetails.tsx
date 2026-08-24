import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Building2,
  GraduationCap,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Clock,
  User,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import DeleteModal from '../components/DeleteModal';
import { fetchStudentById, deleteStudent, getErrorMessage } from '../services/api';
import { Student } from '../types';

export const StudentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useEffect(() => {
    const loadDetails = async () => {
      if (!id) return;
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetchStudentById(id);
        if (response.success && response.data) {
          setStudent(response.data);
        } else {
          setError(response.message || 'Student record not found');
        }
      } catch (err: any) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };

    loadDetails();
  }, [id]);

  const handleConfirmDelete = async () => {
    if (!student || !id) return;
    setIsDeleting(true);
    try {
      const sId = student._id || student.studentId || id;
      const res = await deleteStudent(sId);
      if (res.success) {
        navigate('/students', {
          state: { message: `Student "${student.name}" deleted successfully.` },
        });
      } else {
        setError(res.message || 'Failed to delete student.');
        setIsDeleteModalOpen(false);
      }
    } catch (err: any) {
      setError(getErrorMessage(err));
      setIsDeleteModalOpen(false);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateStr?: string | Date) => {
    if (!dateStr) return 'Not Provided';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return String(dateStr);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div id="details-loading-state" className="max-w-4xl mx-auto p-12 text-center">
        <div className="inline-block w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">Loading student profile...</p>
      </div>
    );
  }

  if (error || !student) {
    return (
      <div id="details-error-state" className="max-w-4xl mx-auto p-8 bg-white rounded-xl border border-slate-200 text-center shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Student Record Not Found</h2>
        <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">{error || 'Could not retrieve student details.'}</p>
        <Link
          to="/students"
          className="inline-flex items-center space-x-2 mt-4 px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Students
        </Link>
      </div>
    );
  }

  const sKey = student._id || student.studentId;

  return (
    <div id="student-details-page" className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar with Back Button & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          to="/students"
          id="back-to-students-list-btn"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Students Directory</span>
        </Link>

        <div className="flex items-center space-x-2.5">
          <Link
            to={`/students/${sKey}/edit`}
            id="details-edit-student-btn"
            className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-2xs transition-colors"
          >
            <Pencil className="w-3.5 h-3.5 text-blue-600" />
            <span>Edit Profile</span>
          </Link>

          <button
            type="button"
            id="details-delete-student-btn"
            onClick={() => setIsDeleteModalOpen(true)}
            className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-2xl shadow-md shadow-blue-200 shrink-0">
              {student.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                  {student.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 font-mono">
                  #{student.studentId}
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1 flex items-center space-x-2">
                <span className="font-semibold text-slate-700">{student.department}</span>
                <span>•</span>
                <span>{student.year}</span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-xs">Section {student.section}</span>
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-start sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 text-xs text-slate-500">
            <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Active Student</span>
            </span>
            <span className="mt-2 text-slate-400">
              Registered: {formatDate(student.createdAt)}
            </span>
          </div>
        </div>

        {/* Profile Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
          {/* Academic Information */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center">
              <span className="w-1.5 h-3.5 bg-blue-500 rounded-full mr-2"></span>
              Academic Enrollment
            </h3>

            <div className="bg-slate-50/80 rounded-xl p-5 space-y-3 text-sm border border-slate-200/80">
              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500">Department:</span>
                <span className="font-semibold text-slate-900">{student.department}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500">Academic Year:</span>
                <span className="font-semibold text-slate-900">{student.year}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500">Class Section:</span>
                <span className="font-semibold text-slate-900 font-mono">Section {student.section}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Enrollment ID:</span>
                <span className="font-bold text-blue-700 font-mono">#{student.studentId}</span>
              </div>
            </div>
          </div>

          {/* Contact & Personal Information */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center">
              <span className="w-1.5 h-3.5 bg-blue-500 rounded-full mr-2"></span>
              Personal & Contact Details
            </h3>

            <div className="bg-slate-50/80 rounded-xl p-5 space-y-3 text-sm border border-slate-200/80">
              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500 flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" /> <span>Email:</span>
                </span>
                <a
                  href={`mailto:${student.email}`}
                  className="font-semibold text-blue-600 hover:underline"
                >
                  {student.email}
                </a>
              </div>

              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500 flex items-center space-x-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> <span>Phone:</span>
                </span>
                <span className="font-semibold text-slate-900">{student.phone}</span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500 flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> <span>Date of Birth:</span>
                </span>
                <span className="font-semibold text-slate-900">
                  {formatDate(student.dateOfBirth)}
                </span>
              </div>

              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500">Gender:</span>
                <span className="font-semibold text-slate-900">
                  {student.gender || 'Not specified'}
                </span>
              </div>

              <div className="flex flex-col py-1.5">
                <span className="text-slate-500 flex items-center space-x-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" /> <span>Address:</span>
                </span>
                <span className="font-medium text-slate-800 text-xs bg-white p-2.5 rounded-lg border border-slate-200">
                  {student.address || 'No residential address on file'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Audit timestamps */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-400">
          <span className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" /> <span>Created: {formatDate(student.createdAt)}</span>
          </span>
          {student.updatedAt && (
            <span>Last Updated: {formatDate(student.updatedAt)}</span>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        student={student}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default StudentDetails;
