
import React, { useState, useMemo } from 'react';
import { stations } from './data/stations';
import type { Station } from './types';
import StationList from './components/StationList';
import StationDetail from './components/StationDetail';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);

  const selectedStation = useMemo(() => {
    if (!selectedStationId) return null;
    return stations.find(s => s.id === selectedStationId) || null;
  }, [selectedStationId]);

  const handleSelectStation = (id: string) => {
    setSelectedStationId(id);
  };

  const handleGoBack = () => {
    setSelectedStationId(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
        {selectedStation ? (
          <StationDetail station={selectedStation} onBack={handleGoBack} />
        ) : (
          <StationList stations={stations} onSelectStation={handleSelectStation} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
