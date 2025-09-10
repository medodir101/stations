
import type { Station } from '../types';

export const stations: Station[] = [
  {
    "id": "tadart63",
    "name": "Tadart 63",
    "energyKw": 63,
    "location": {
      "latitude": 30.4071,
      "longitude": -9.5074
    },
    "poste_de_transformateur": {
      "marque": "Schneider Electric",
      "type": "Triphasé",
      "serie": "SN63T",
      "puissance": "630 kVA"
    },
    "cellule_mt": {
      "quantite": 2,
      "type": "Cellule MT",
      "courant_nominal": "400 A",
      "tension_disolement": "24 kV"
    },
    "disjoncteur_tgbt": {
      "quantite": 1,
      "marque": "Siemens",
      "type": "Compact NSX",
      "courant_nominal": "125 A"
    },
    "groupe_electrogene": {
      "marque": "Cummins",
      "modele": "C100D5",
      "puissance_principale": "100 kVA",
      "puissance_secours": "90 kVA",
      "capacite_reservoir": "500 L"
    },
    "groupe_electropompes": [
      {
        "type_pompe": "Centrifuge",
        "moteur": "Grundfos",
        "puissance_kw": 7.5,
        "debit_m3h": 50,
        "h_m": 60,
        "courant": "15 A",
        "quantite": 3
      }
    ],
    "armoires_electriques": {
      "disjoncteur": "Schneider",
      "contacteur": "ABB"
    }
  },
  {
    "id": "tamraght30",
    "name": "Tamraght 30",
    "energyKw": 30,
    "location": {
      "latitude": 30.4930,
      "longitude": -9.6970
    },
    "poste_de_transformateur": {
      "marque": "ABB",
      "type": "Sec",
      "serie": "ABBT30",
      "puissance": "300 kVA"
    },
    "cellule_mt": {
      "quantite": 1,
      "type": "Cellule MT",
      "courant_nominal": "250 A",
      "tension_disolement": "12 kV"
    },
    "disjoncteur_tgbt": {
      "quantite": 1,
      "marque": "Legrand",
      "type": "DPX",
      "courant_nominal": "63 A"
    },
    "groupe_electrogene": {
      "marque": "Caterpillar",
      "modele": "CAT30",
      "puissance_principale": "30 kVA",
      "puissance_secours": "25 kVA",
      "capacite_reservoir": "200 L"
    },
    "groupe_electropompes": [
      {
        "type_pompe": "Immergée",
        "moteur": "Wilo",
        "puissance_kw": 5.0,
        "debit_m3h": 30,
        "h_m": 45,
        "courant": "10 A",
        "quantite": 2
      }
    ],
    "armoires_electriques": {
      "disjoncteur": "Legrand",
      "contacteur": "Siemens"
    }
  },
  {
    "id": "aourir50",
    "name": "Aourir 50",
    "energyKw": 50,
    "location": {
      "latitude": 30.47,
      "longitude": -9.65
    },
    "poste_de_transformateur": {
      "marque": "Siemens",
      "type": "Triphasé",
      "serie": "SM50T",
      "puissance": "500 kVA"
    },
    "cellule_mt": {
      "quantite": 2,
      "type": "Cellule MT",
      "courant_nominal": "350 A",
      "tension_disolement": "20 kV"
    },
    "disjoncteur_tgbt": {
      "quantite": 1,
      "marque": "Schneider",
      "type": "Masterpact",
      "courant_nominal": "100 A"
    },
    "groupe_electrogene": {
      "marque": "Pramac",
      "modele": "GSL50",
      "puissance_principale": "50 kVA",
      "puissance_secours": "45 kVA",
      "capacite_reservoir": "300 L"
    },
    "groupe_electropompes": [
        {
            "type_pompe": "Centrifuge",
            "moteur": "KSB",
            "puissance_kw": 11.0,
            "debit_m3h": 70,
            "h_m": 55,
            "courant": "22 A",
            "quantite": 2
        },
        {
            "type_pompe": "Booster",
            "moteur": "DAB",
            "puissance_kw": 4.0,
            "debit_m3h": 25,
            "h_m": 70,
            "courant": "8 A",
            "quantite": 1
        }
    ],
    "armoires_electriques": {
      "disjoncteur": "ABB",
      "contacteur": "Siemens"
    }
  }
];
