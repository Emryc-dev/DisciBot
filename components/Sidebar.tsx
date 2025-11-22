import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ListTodo, CheckCircle, BookOpen, Settings } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/plan', icon: ListTodo, label: 'Daily Plan' },
    { path: '/validate', icon: CheckCircle, label: 'Validation' },
    { path: '/journals', icon: BookOpen, label: 'Journals' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full md:relative md:w-64 md:h-screen bg-dark-card border-t md:border-t-0 md:border-r border-[#333] z-50">
      <div className="flex flex-col h-full">
        <div className="hidden md:flex items-center justify-center h-20 border-b border-[#333]">
          <h1 className="text-2xl font-heading font-bold tracking-wider text-accent-blue">
            EMRYC
          </h1>
        </div>
        
        <nav className="flex-1 flex flex-row md:flex-col justify-around md:justify-start md:p-4 gap-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 p-3 md:px-4 rounded-lg transition-all duration-200 ${
                isActive(item.path)
                  ? 'bg-accent-blue/10 text-accent-blue font-medium'
                  : 'text-text-secondary hover:text-text-primary hover:bg-[#2a2a2a]'
              }`}
            >
              <item.icon size={20} />
              <span className="hidden md:block">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden md:block p-6 text-xs text-text-secondary text-center">
          <p>DISCIPLINE ENGINE v1.0</p>
        </div>
      </div>
    </div>
  );
};