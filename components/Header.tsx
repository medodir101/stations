
import React from 'react';

const WaterDropIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s9.75 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v5.69l-1.72-1.72a.75.75 0 00-1.06 1.06l3 3a.75.75 0 001.06 0l3-3a.75.75 0 10-1.06-1.06l-1.72 1.72V9z"
      clipRule="evenodd"
    />
     <path d="M12 2.25C6.486 2.25 2.25 6.486 2.25 12c0 3.784 2.123 7.04 5.21 8.571.312.146.64.219.965.219a1.724 1.724 0 001.07-.386C9.9 20.04 12 17.55 12 15V9.75a3.75 3.75 0 013.75-3.75c2.071 0 3.75 1.679 3.75 3.75 0 2.82-2.31 5.12-5.12 5.12-.48 0-.94-.08-1.38-.23a.75.75 0 00-.82.38l-.66 1.28c-.24.46.03.98.54 1.12 1.05.3 2.18.45 3.37.45 5.514 0 10-4.486 10-10S17.514 2.25 12 2.25z" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <WaterDropIcon className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
              Station Data Manager
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
