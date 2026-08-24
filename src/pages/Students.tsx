import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  UserPlus,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  X,
  Users,
} from 'lucide-react';
import StudentTable from '../components/StudentTable';
import DeleteModal from '../components/DeleteModal';
import { fetchStudents, deleteStudent, getErrorMessage } from '../services/api';
import { Student } from '../types';
import { DEPARTMENTS, YEARS } from '../components/StudentForm';

export const Students: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState<string>(searchParams.get('search') || '');
  const [selectedDept, setSelectedDept] = useState<string>(
    searchParams.get('department') || 'All Departments'
  );
  const [selectedYear, setSelectedYear] = useState<string>(
    searchParams.get('year') || 'All Years'
  );

  // Delete modal state
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const loadStudents = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params: any = {};
      if (searchTerm.trim()) params.search = searchTerm.trim();
      if (selectedDept && selectedDept !== 'All Departments') params.department = selectedDept;
      if (selectedYear && selectedYear !== 'All Years') params.year = selectedYear;

      const response = await fetchStudents(params);
      if (response.success && response.data) {
        setStudents(response.data);
      } else {
        setError(response.message || 'Failed to fetch students');
      }
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [selectedDept, selectedYear]);

  // Handle Search submit / on change with debounce or explicit search
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadStudents();
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedDept('All Departments');
    setSelectedYear('All Years');
    setSearchParams({});
  };

  // Delete Flow
  const handleDeleteClick = (student: Student) => {
    setStudentToDelete(student);
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;
    setIsDeleting(true);
    try {
      const studentId = studentToDelete._id || studentToDelete.studentId;
      const response = await deleteStudent(studentId);
      if (response.success) {
        setSuccessMessage(`Student "${studentToDelete.name}" was successfully deleted.`);
        setStudentToDelete(null);
        await loadStudents();
      } else {
        setError(response.message || 'Failed to delete student.');
      }
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (!isDeleting) {
      setStudentToDelete(null);
    }
  };

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedDept !== 'All Departments' ||
    selectedYear !== 'All Years';

  return (
    <div id="students-page" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center">
            <span className="w-1.5 h-4 bg-blue-500 rounded-full mr-2"></span>
            Student Management Directory
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Browse, search, edit, and organize enrolled college students.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            type="button"
            id="refresh-students-list-btn"
            onClick={loadStudents}
            disabled={isLoading}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors shadow-2xs disabled:opacity-50"
            title="Refresh list"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <Link
            to="/students/add"
            id="students-add-new-btn"
            className="inline-flex items-center space-x-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Student</span>
          </Link>
        </div>
      </div>

      {/* Success Notification */}
      {successMessage && (
        <div
          id="students-success-banner"
          className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-emerald-800 text-sm animate-fade-in"
        >
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="font-medium">{successMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessMessage(null)}
            className="p-1 text-emerald-600 hover:text-emerald-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div
          id="students-error-banner"
          className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-center justify-between text-red-700 text-sm"
        >
          <div className="flex items-center space-x-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            <span className="font-medium">{error}</span>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            className="p-1 text-red-600 hover:text-red-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div
        id="students-filter-panel"
        className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4"
      >
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-6 relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              id="student-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Student ID, Name, or Email..."
              className="w-full pl-10 pr-24 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-slate-800"
            />
            <button
              type="submit"
              id="search-submit-btn"
              className="absolute right-1.5 top-1.5 bottom-1.5 px-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
            >
              Search
            </button>
          </div>

          {/* Department Filter */}
          <div className="md:col-span-3">
            <select
              id="department-filter-select"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-slate-800 font-medium"
            >
              <option value="All Departments">All Departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div className="md:col-span-3">
            <select
              id="year-filter-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-slate-800 font-medium"
            >
              <option value="All Years">All Years</option>
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </form>

        {/* Results summary & clear filters */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-700">
              Showing {students.length} {students.length === 1 ? 'student' : 'students'}
            </span>
            {hasActiveFilters && (
              <span className="text-slate-400"> (Filtered results)</span>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              id="clear-all-filters-btn"
              onClick={handleClearFilters}
              className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-800 font-semibold hover:underline"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Student Table */}
      <StudentTable
        students={students}
        onDeleteClick={handleDeleteClick}
        isLoading={isLoading}
      />

      {/* Delete confirmation modal */}
      <DeleteModal
        isOpen={!!studentToDelete}
        student={studentToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default Students;
