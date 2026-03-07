import React from 'react';
import { Bell, User } from 'lucide-react';

const Topbar = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-10 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800">
        {/* Placeholder for page title, can be dynamic later */}
        Overview
      </h2>
      
      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center space-x-3 border-l pl-4 border-gray-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-gray-900">Admin Staff</p>
            <p className="text-xs text-gray-500">Kasir Utama</p>
          </div>
          <div className="h-9 w-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 border border-gray-200">
            <User className="h-5 w-5" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
