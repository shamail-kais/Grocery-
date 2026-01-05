import React from 'react';
import Sidebar from './Sidebar';
import ProfileContent from './ProfileContent';

const InstagramDesktopLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* 1. Sidebar (Fixed width, always visible on desktop) */}
      <div className="hidden lg:block w-64 border-r border-gray-200 fixed top-0 left-0 bottom-0 bg-white">
        <Sidebar />
      </div>

      {/* 2. Main Content Area (Pushes right to accommodate the fixed sidebar) */}
      <div className="flex-grow lg:ml-64 p-6">
        <ProfileContent />
      </div>
      
    </div>
  );
};

export default InstagramDesktopLayout;