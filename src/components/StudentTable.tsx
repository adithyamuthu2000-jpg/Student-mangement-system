import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2, Users } from 'lucide-react';
import { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  onDeleteClick: (student: Student) => void;
  isLoading: boolean;
}

export const StudentTable: React.FC<StudentTableProps> = ({
  students,
  onDeleteClick,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div
        id="table-loading-skeleton"
        className="bg-white rounded-xl border border-slate-200 p-10 text-center shadow-sm"
      >
        <div className="inline-block w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">Loading student records...</p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div
        id="table-empty-state"
        className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-sm"
      >
        <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 mx-auto flex items-center justify-center text-slate-400 mb-3">
          <Users className="w-6 h-6" />
        </div>
        <h4 className="text-base font-semibold text-slate-800">No Students Found</h4>
        <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
          No student records match the selected search or filter criteria. Try adjusting your filters or add a new student.
        </p>
        <Link
          to="/students/add"
          id="empty-state-add-student-btn"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-xs"
        >
          Add New Student
        </Link>
      </div>
    );
  }

  const getDeptBadgeColor = (dept: string) => {
    switch (dept) {
      case 'Computer Science':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Information Technology':
        return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case 'Electronics':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Electrical':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Mechanical':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Civil':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div
      id="students-table-container"
      className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" id="students-data-table">
          <thead>
            <tr className="bg-white text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-100">
              <th className="px-6 py-4 font-semibold">Student ID</th>
              <th className="px-6 py-4 font-semibold">Full Name</th>
              <th className="px-6 py-4 font-semibold">Email & Phone</th>
              <th className="px-6 py-4 font-semibold">Department</th>
              <th className="px-6 py-4 font-semibold">Year/Sec</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-50 text-slate-700">
            {students.map((student) => {
              const studentKey = student._id || student.studentId;
              return (
                <tr
                  key={studentKey}
                  id={`student-row-${student.studentId}`}
                  className="hover:bg-blue-50/30 transition-colors"
                >
                  <td className="px-6 py-4 font-mono text-slate-500 text-sm font-medium">
                    #{student.studentId}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">
                    <Link
                      to={`/students/${studentKey}`}
                      className="hover:text-blue-600 transition-colors"
                    >
                      {student.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-800 text-sm">{student.email}</div>
                    <div className="text-xs text-slate-400">{student.phone}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2.5 py-1 rounded text-xs font-semibold border ${getDeptBadgeColor(
                        student.department
                      )}`}
                    >
                      {student.department}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-slate-800">{student.year}</span>
                    <span className="ml-1.5 text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">
                      Sec {student.section}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <div className="inline-flex items-center gap-1 justify-end">
                      <Link
                        to={`/students/${studentKey}`}
                        id={`view-student-${student.studentId}`}
                        title="View Details"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/students/${studentKey}/edit`}
                        id={`edit-student-${student.studentId}`}
                        title="Edit Student"
                        className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        id={`delete-student-${student.studentId}`}
                        title="Delete Student"
                        onClick={() => onDeleteClick(student)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
