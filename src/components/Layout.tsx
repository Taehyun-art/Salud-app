import React from 'react';
import { Activity, Users, Settings, Bell, Menu } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (view: 'dashboard' | 'patients') => void;
  activeView: string;
}

const Layout: React.FC<LayoutProps> = ({ children, onNavigate, activeView }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <Activity size={28} />
            SaludApp
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => onNavigate('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              activeView === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Activity size={20} />
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('patients')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              activeView === 'patients' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Users size={20} />
            Pacientes
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
            <Settings size={20} />
            Configuración
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <button className="md:hidden text-gray-600">
            <Menu size={24} />
          </button>
          <div className="flex-1 md:flex-none"></div>
          <div className="flex items-center gap-4">
            <button className="text-gray-600 p-2 hover:bg-gray-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 border-l pl-4 border-gray-200">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                DR
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">Dr. Roberto</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
