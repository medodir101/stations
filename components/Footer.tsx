
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="container mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-slate-500">
          © {currentYear} Station Technical Data Manager. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
