import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { Student } from '../types';

interface DeleteModalProps {
  isOpen: boolean;
  student: Student | null;
  onConfirm: () => void;
  onCancel: () => void;
  isDeleting: boolean;
}

export const DeleteModal: React.FC<DeleteModalProps> = ({
  isOpen,
  student,
  onConfirm,
  onCancel,
  isDeleting,
}) => {
  if (!isOpen || !student) return null;

  return (
    <div
      id="delete-confirmation-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        id="delete-modal-card"
        className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl border border-slate-200 transform transition-all"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between pb-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-2">
          <h3 className="text-lg font-bold text-slate-900 flex items-center">
            <span className="w-1.5 h-4 bg-red-500 rounded-full mr-2"></span>
            Delete Student Record
          </h3>
          <p className="text-sm text-slate-600 mt-2">
            Are you sure you want to delete this student? This action cannot be undone.
          </p>

          <div className="mt-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-sm">
            <p className="font-bold text-slate-900">{student.name}</p>
            <p className="text-xs text-slate-500 mt-1">
              ID: <span className="font-mono font-medium text-slate-700">#{student.studentId}</span> • {student.department}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end space-x-3">
          <button
            id="cancel-delete-btn"
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className="px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            id="confirm-delete-btn"
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="inline-flex items-center space-x-1.5 px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs transition-colors disabled:opacity-50"
          >
            {isDeleting ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Delete Student</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
