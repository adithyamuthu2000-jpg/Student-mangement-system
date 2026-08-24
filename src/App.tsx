import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import StudentDetails from './pages/StudentDetails';
import { resetSampleData } from './services/api';

export function App() {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleResetData = async () => {
    setIsResetting(true);
    try {
      await resetSampleData();
      setToastMessage('Database successfully reset to default sample students.');
      setTimeout(() => setToastMessage(null), 4000);
      // Reload current route state
      window.location.reload();
    } catch (err: any) {
      setToastMessage('Failed to reset sample data.');
      setTimeout(() => setToastMessage(null), 4000);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans antialiased selection:bg-blue-500 selection:text-white">
        {/* Top Navbar */}
        <Navbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          onResetData={handleResetData}
          isResetting={isResetting}
        />

        {/* Global Toast Notification */}
        {toastMessage && (
          <div
            id="app-global-toast"
            className="fixed top-20 right-6 z-50 bg-[#0F172A] text-white px-5 py-3 rounded-xl shadow-xl text-sm border border-slate-800 flex items-center gap-2.5 animate-bounce"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            <span className="font-medium">{toastMessage}</span>
          </div>
        )}

        {/* Main Layout Body */}
        <div className="flex flex-1">
          {/* Sidebar */}
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

          {/* Main Content Area */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/students/add" element={<AddStudent />} />
              <Route path="/students/:id" element={<StudentDetails />} />
              <Route path="/students/:id/edit" element={<EditStudent />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
