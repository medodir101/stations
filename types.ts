
export interface Location {
  latitude: number;
  longitude: number;
}

export interface PosteDeTransformateur {
  marque: string;
  type: string;
  serie: string;
  puissance: string;
}

export interface CelluleMT {
  quantite: number;
  type: string;
  courant_nominal: string;
  tension_disolement: string;
}

export interface DisjoncteurTGBT {
  quantite: number;
  marque: string;
  type: string;
  courant_nominal: string;
}

export interface GroupeElectrogene {
  marque: string;
  modele: string;
  puissance_principale: string;
  puissance_secours: string;
  capacite_reservoir: string;
}

export interface GroupeElectropompe {
  type_pompe: string;
  moteur: string;
  puissance_kw: number;
  debit_m3h: number;
  h_m: number;
  courant: string;
  quantite: number;
}

export interface ArmoiresElectriques {
  disjoncteur: string;
  contacteur: string;
}

export interface Station {
  id: string;
  name: string;
  energyKw: number;
  location: Location;
  poste_de_transformateur: PosteDeTransformateur;
  cellule_mt: CelluleMT;
  disjoncteur_tgbt: DisjoncteurTGBT;
  groupe_electrogene: GroupeElectrogene;
  groupe_electropompes: GroupeElectropompe[];
  armoires_electriques: ArmoiresElectriques;
}
