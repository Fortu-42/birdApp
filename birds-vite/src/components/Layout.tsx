import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-gray-50 border-r border-gray-200 min-h-screen">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900">The Birds App</h1>
            <p className="text-sm text-gray-600 mt-1">By Copilot</p>
          </div>
          <nav className="px-6">
            <a
              href="/"
              className="block px-4 py-2 text-gray-700 bg-blue-50 rounded-lg mb-2 hover:bg-blue-100 transition-colors"
            >
              Home
            </a>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
