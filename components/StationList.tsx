
import React, { useState, useMemo } from 'react';
import type { Station } from '../types';
import { StationCard } from './StationCard';

interface StationListProps {
  stations: Station[];
  onSelectStation: (id: string) => void;
}

const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
);


const StationList: React.FC<StationListProps> = ({ stations, onSelectStation }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStations = useMemo(() => {
    if (!searchTerm) {
      return stations;
    }
    return stations.filter(station =>
      station.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [stations, searchTerm]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Water Stations Overview</h2>
        <p className="mt-2 text-lg text-slate-600">Browse and select a station to view its technical details.</p>
      </div>
      
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
           <SearchIcon className="h-5 w-5 text-slate-400"/>
        </div>
        <input
          type="text"
          placeholder="Search for a station..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="block w-full rounded-md border-0 py-2.5 pl-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
        />
      </div>

      {filteredStations.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStations.map(station => (
            <StationCard key={station.id} station={station} onSelectStation={onSelectStation} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-4 bg-white rounded-lg shadow">
            <h3 className="mt-2 text-sm font-semibold text-slate-900">No stations found</h3>
            <p className="mt-1 text-sm text-slate-500">Your search for "{searchTerm}" did not match any stations.</p>
        </div>
      )}
    </div>
  );
};

export default StationList;
