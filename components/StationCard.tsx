
import React from 'react';
import type { Station } from '../types';

interface StationCardProps {
  station: Station;
  onSelectStation: (id: string) => void;
}

const BoltIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
);

const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
);


export const StationCard: React.FC<StationCardProps> = ({ station, onSelectStation }) => {
  return (
    <div
      onClick={() => onSelectStation(station.id)}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col overflow-hidden"
    >
        <div className="p-5 flex-grow">
            <h3 className="text-lg font-semibold text-slate-900 truncate">{station.name}</h3>
            <div className="mt-2 flex items-center text-sm text-slate-500">
                <BoltIcon className="h-4 w-4 mr-1.5 text-amber-500" />
                <span>{station.energyKw} kW</span>
            </div>
            <div className="mt-1 flex items-center text-sm text-slate-500">
                <MapPinIcon className="h-4 w-4 mr-1.5 text-rose-500" />
                <span>{station.location.latitude.toFixed(4)}, {station.location.longitude.toFixed(4)}</span>
            </div>
        </div>
        <div className="bg-slate-50 px-5 py-3 text-right">
            <span className="text-sm font-medium text-blue-600 hover:text-blue-800">
                View Details &rarr;
            </span>
        </div>
    </div>
  );
};
