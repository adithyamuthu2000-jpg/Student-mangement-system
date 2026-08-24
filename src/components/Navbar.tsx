import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PlusCircle, RefreshCw, Search, User } from 'lucide-react';

interface NavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onResetData?: () => void;
  isResetting?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  sidebarOpen,
  setSidebarOpen,
  onResetData,
  isResetting = false,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [navSearch, setNavSearch] = React.useState('');

  const handleNavSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/students?search=${encodeURIComponent(navSearch.trim())}`);
    }
  };

  return (
    <header
      id="app-header"
      className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Left: Mobile Toggle & Brand */}
        <div className="flex items-center space-x-3">
          <button
            id="mobile-sidebar-toggle"
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            aria-label="Toggle sidebar menu"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link
            to="/"
            id="brand-logo-link"
            className="flex items-center space-x-3 group focus:outline-hidden"
          >
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-lg text-white shadow-xs group-hover:bg-blue-600 transition-colors">
              S
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight uppercase text-slate-900">
                  Student Management
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                  College Portal
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Center/Right: Quick Search & Admin User info */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          {/* Quick Search Input */}
          <form onSubmit={handleNavSearch} className="relative hidden md:block">
            <input
              type="text"
              id="header-nav-search-input"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Search ID or Name..."
              className="bg-slate-100 border-none rounded-full py-1.5 px-10 text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-800 w-56 lg:w-64 transition-all"
            />
            <div className="absolute left-3 top-2 text-slate-400">
              <Search className="w-4 h-4" />
            </div>
          </form>

          {/* Reset Demo Data Action */}
          {onResetData && (
            <button
              id="reset-sample-data-btn"
              type="button"
              onClick={onResetData}
              disabled={isResetting}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors disabled:opacity-50"
              title="Reset to default sample students"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isResetting ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Reset Data</span>
            </button>
          )}

          {/* Quick Add Student Button */}
          {location.pathname !== '/students/add' && (
            <Link
              to="/students/add"
              id="header-quick-add-btn"
              className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Student</span>
            </Link>
          )}

          {/* User Profile Badge */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600">
              <User className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-slate-800 hidden lg:inline">Admin User</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
