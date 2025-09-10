
import React from 'react';
import type { Station, GroupeElectropompe } from '../types';

interface StationDetailProps {
  station: Station;
  onBack: () => void;
}

const BackArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
  </svg>
);

const DetailRow: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
  <div className="flex justify-between items-start py-2 border-b border-slate-200 last:border-b-0">
    <dt className="text-sm font-medium text-slate-600">{label}:</dt>
    <dd className="text-sm text-slate-800 text-right font-mono">{value}</dd>
  </div>
);

const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
        <h3 className="text-base font-semibold leading-6 text-slate-900">{title}</h3>
    </div>
    <div className="p-4">
        <dl className="space-y-1">{children}</dl>
    </div>
  </div>
);

const StationDetail: React.FC<StationDetailProps> = ({ station, onBack }) => {
    const { poste_de_transformateur: pdt, cellule_mt, disjoncteur_tgbt, groupe_electrogene, groupe_electropompes, armoires_electriques } = station;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Fiche Technique - {station.name}</h2>
          <p className="mt-1 text-lg text-slate-600">Detailed specifications for the selected station.</p>
        </div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-x-2 rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition-colors"
        >
          <BackArrowIcon className="-ml-0.5 h-5 w-5" />
          Back to List
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <DetailSection title="Poste de transformateur">
          <DetailRow label="Marque" value={pdt.marque} />
          <DetailRow label="Type" value={pdt.type} />
          <DetailRow label="Série" value={pdt.serie} />
          <DetailRow label="Puissance" value={pdt.puissance} />
        </DetailSection>

        <DetailSection title="Cellule MT">
            <DetailRow label="Quantité" value={cellule_mt.quantite} />
            <DetailRow label="Type" value={cellule_mt.type} />
            <DetailRow label="Courant nominal" value={cellule_mt.courant_nominal} />
            <DetailRow label="Tension d'Isolement" value={cellule_mt.tension_disolement} />
        </DetailSection>
        
        <DetailSection title="Disjoncteur TGBT">
            <DetailRow label="Quantité" value={disjoncteur_tgbt.quantite} />
            <DetailRow label="Marque" value={disjoncteur_tgbt.marque} />
            <DetailRow label="Type" value={disjoncteur_tgbt.type} />
            <DetailRow label="Courant nominal" value={disjoncteur_tgbt.courant_nominal} />
        </DetailSection>
        
        <DetailSection title="Groupe électrogène">
            <DetailRow label="Marque" value={groupe_electrogene.marque} />
            <DetailRow label="Modèle" value={groupe_electrogene.modele} />
            <DetailRow label="Puissance principale" value={groupe_electrogene.puissance_principale} />
            <DetailRow label="Puissance secours" value={groupe_electrogene.puissance_secours} />
            <DetailRow label="Capacité réservoir" value={groupe_electrogene.capacite_reservoir} />
        </DetailSection>

        <DetailSection title="Armoires électriques">
            <DetailRow label="Disjoncteur" value={armoires_electriques.disjoncteur} />
            <DetailRow label="Contacteur" value={armoires_electriques.contacteur} />
        </DetailSection>

        <div className="lg:col-span-3 space-y-6">
        {groupe_electropompes.map((pump, index) => (
             <DetailSection key={index} title={`Groupe électropompes ${groupe_electropompes.length > 1 ? `#${index + 1}` : ''}`}>
                <DetailRow label="Type de pompe" value={pump.type_pompe} />
                <DetailRow label="Moteur" value={pump.moteur} />
                <DetailRow label="Puissance kW" value={`${pump.puissance_kw} kW`} />
                <DetailRow label="Débit m³/h" value={`${pump.debit_m3h} m³/h`} />
                <DetailRow label="H m" value={`${pump.h_m} m`} />
                <DetailRow label="Courant" value={pump.courant} />
                <DetailRow label="Quantité" value={pump.quantite} />
            </DetailSection>
        ))}
        </div>

      </div>
    </div>
  );
};

export default StationDetail;
