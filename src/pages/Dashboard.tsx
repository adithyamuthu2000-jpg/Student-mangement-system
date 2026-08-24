import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Building2,
  Calendar,
  UserPlus,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  Eye,
  GraduationCap,
  Plus,
} from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import { fetchDashboardStats, resetSampleData, getErrorMessage } from '../services/api';
import { DashboardStats, Student } from '../types';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState<boolean>(false);

  const loadDashboard = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchDashboardStats();
      if (response.success && response.data) {
        setStats(response.data);
      } else {
        setError(response.message || 'Failed to load dashboard metrics');
      }
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleResetData = async () => {
    setIsResetting(true);
    try {
      await resetSampleData();
      await loadDashboard();
    } catch (err: any) {
      setError(getErrorMessage(err));
    } finally {
      setIsResetting(false);
    }
  };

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
    <div id="dashboard-page" className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Overview Dashboard
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Student Management System academic status and enrollment activity.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            type="button"
            id="refresh-dashboard-btn"
            onClick={loadDashboard}
            disabled={isLoading}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors shadow-2xs disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div
          id="dashboard-error-banner"
          className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start justify-between text-red-700 text-sm"
        >
          <div className="flex items-start space-x-2.5">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Unable to fetch dashboard metrics</p>
              <p className="mt-0.5">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadDashboard}
            className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-medium rounded-lg"
          >
            Retry
          </button>
        </div>
      )}

      {/* Geometric Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          id="card-total-students"
          title="Total Students"
          value={isLoading ? '-' : stats?.totalStudents ?? 0}
          icon={Users}
          deltaText="+12% from last term"
          deltaType="positive"
          colorClass="text-blue-600 bg-blue-50 border-blue-100"
        />

        <DashboardCard
          id="card-total-departments"
          title="Departments"
          value={isLoading ? '-' : (stats?.totalDepartments ?? 6).toString().padStart(2, '0')}
          icon={Building2}
          deltaText="Active faculties"
          deltaType="neutral"
          colorClass="text-blue-600 bg-blue-50 border-blue-100"
        />

        <DashboardCard
          id="card-academic-years"
          title="Academic Batches"
          value="04"
          icon={GraduationCap}
          deltaText="1st - 4th Year Active"
          deltaType="positive"
          colorClass="text-emerald-600 bg-emerald-50 border-emerald-100"
        />

        <Link
          to="/students/add"
          id="dashboard-grid-quick-add"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex flex-col items-center justify-center space-y-2 transition-all shadow-lg shadow-blue-500/20 p-6 group focus:outline-hidden"
        >
          <div className="bg-white/20 group-hover:bg-white/30 p-2 rounded-full transition-colors">
            <Plus className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold uppercase text-xs tracking-widest text-center">
            Quick Add Student
          </span>
        </Link>
      </div>

      {/* Department Breakdown Section */}
      {stats?.departmentStats && (
        <div
          id="department-breakdown-section"
          className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h3 className="font-bold text-slate-800 flex items-center text-sm">
              <span className="w-1.5 h-4 bg-blue-500 rounded-full mr-2"></span>
              Department Enrollment Distribution
            </h3>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              {Object.keys(stats.departmentStats).length} Departments
            </span>
          </div>
          <div className="p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(stats.departmentStats).map(([dept, count]) => (
              <div
                key={dept}
                className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 text-center hover:bg-blue-50/20 transition-colors"
              >
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider truncate" title={dept}>
                  {dept}
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{count}</p>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Enrolled</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recently Added Students Section */}
      <div
        id="recent-students-section"
        className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="font-bold text-slate-800 flex items-center text-sm">
            <span className="w-1.5 h-4 bg-blue-500 rounded-full mr-2"></span>
            Recently Added Students
          </h3>

          <Link
            to="/students"
            id="view-all-students-link"
            className="text-blue-600 text-sm font-semibold hover:underline flex items-center space-x-1"
          >
            <span>View Full List</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="p-10 text-center">
            <div className="inline-block w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-3" />
            <p className="text-sm font-medium text-slate-500">Loading recent students...</p>
          </div>
        ) : !stats?.recentStudents || stats.recentStudents.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm text-slate-500">No student records added yet.</p>
            <Link
              to="/students/add"
              className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-blue-600 hover:underline"
            >
              <UserPlus className="w-3.5 h-3.5" /> Add the first student
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" id="recent-students-table">
              <thead>
                <tr className="bg-white text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-100 font-semibold">
                  <th className="px-6 py-4">Student ID</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">Year/Sec</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-50">
                {stats.recentStudents.map((student: Student) => {
                  const sId = student._id || student.studentId;
                  return (
                    <tr key={sId} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-6 py-4 font-mono text-slate-500 text-sm font-medium">
                        #{student.studentId}
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        <Link
                          to={`/students/${sId}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {student.name}
                        </Link>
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
                      <td className="px-6 py-4 text-sm text-slate-700">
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
                            to={`/students/${sId}`}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/students/${sId}/edit`}
                            className="text-blue-600 hover:text-blue-800 font-semibold text-xs ml-1"
                          >
                            Edit
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
