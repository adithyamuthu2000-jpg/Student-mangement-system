import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserPlus, Shield } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const menuItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
      id: 'nav-dashboard-link',
    },
    {
      name: 'Students',
      path: '/students',
      icon: Users,
      id: 'nav-students-link',
    },
    {
      name: 'Add Student',
      path: '/students/add',
      icon: UserPlus,
      id: 'nav-add-student-link',
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          id="sidebar-backdrop"
          className="fixed inset-0 bg-[#0F172A]/60 z-40 md:hidden backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        id="app-sidebar"
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#0F172A] text-white flex flex-col transition-transform duration-200 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } border-r border-slate-800 shadow-xl md:shadow-none min-h-[calc(100vh-4rem)]`}
      >
        {/* Brand header on mobile sidebar or sub-header */}
        <div className="p-5 border-b border-slate-800 flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-lg text-white shadow-xs">
            S
          </div>
          <div>
            <span className="font-bold text-base tracking-tight uppercase text-white block">
              Student Management
            </span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block">
              Academic Portal
            </span>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 py-6 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                id={item.id}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon className="w-5 h-5 shrink-0 opacity-90" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* System info badge */}
        <div className="p-5 text-xs text-slate-500 uppercase tracking-widest font-semibold border-t border-slate-800 flex items-center justify-between">
          <span>System v1.0.4</span>
          <Shield className="w-3.5 h-3.5 text-blue-500/80" />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
