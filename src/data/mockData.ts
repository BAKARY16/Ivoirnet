// ─────────────────────────────────────────────────────────────────────────────
// IVOIRNET VOLAILLE – Mock Data
// ─────────────────────────────────────────────────────────────────────────────

export const kpiData = {
  animauxVivants: { value: 847, evolution: +12, unit: 'têtes', label: 'Animaux vivants' },
  revenuesMensuel: { value: 2_450_000, evolution: +8.3, unit: 'FCFA', label: 'Revenus du mois' },
  mortaliteMois: { value: 23, evolution: -4, unit: 'têtes', label: 'Mortalités ce mois' },
  oeufsProduits: { value: 1_240, evolution: +15, unit: 'unités', label: 'Œufs produits' },
  stockAliments: { value: 850, evolution: -18, unit: 'kg', label: 'Stock aliments' },
  ventesMois: { value: 145, evolution: +22, unit: 'ventes', label: 'Ventes ce mois' },
};

export const mortalityChartData = [
  { semaine: 'S1', mortalites: 3, total: 870 },
  { semaine: 'S2', mortalites: 5, total: 865 },
  { semaine: 'S3', mortalites: 8, total: 857 },
  { semaine: 'S4', mortalites: 7, total: 850 },
  { semaine: 'S5', mortalites: 4, total: 846 },
  { semaine: 'S6', mortalites: 6, total: 840 },
  { semaine: 'S7', mortalites: 9, total: 831 },
  { semaine: 'S8', mortalites: 5, total: 826 },
];

export const revenueChartData = [
  { mois: 'Août', revenus: 1_800_000, depenses: 950_000 },
  { mois: 'Sep', revenus: 2_100_000, depenses: 1_050_000 },
  { mois: 'Oct', revenus: 1_950_000, depenses: 980_000 },
  { mois: 'Nov', revenus: 2_300_000, depenses: 1_100_000 },
  { mois: 'Déc', revenus: 2_700_000, depenses: 1_200_000 },
  { mois: 'Jan', revenus: 2_450_000, depenses: 1_050_000 },
];

export const feedConsumptionData = [
  { lot: 'Lot A', consommation: 245, ic: 1.8 },
  { lot: 'Lot B', consommation: 312, ic: 2.1 },
  { lot: 'Lot C', consommation: 189, ic: 1.6 },
  { lot: 'Lot D', consommation: 267, ic: 1.9 },
  { lot: 'Lot E', consommation: 198, ic: 1.7 },
];

export const alertesData = [
  { id: 1, type: 'danger', titre: 'Stock aliments critique', message: 'Seuil critique atteint : 850 kg restants (< 1 000 kg)', temps: 'Il y a 2h', icone: 'AlertTriangle' },
  { id: 2, type: 'warning', titre: 'Vaccination Newcastle due', message: 'Lot B – Vaccin Newcastle à administrer dans 3 jours', temps: 'Il y a 5h', icone: 'Syringe' },
  { id: 3, type: 'warning', titre: 'Facture impayée', message: 'Client KOUADIO Brou – 185 000 FCFA en attente depuis 14 jours', temps: 'Hier', icone: 'Receipt' },
  { id: 4, type: 'info', titre: 'Mortalité élevée – Lot C', message: 'Taux de mortalité > 3% détecté sur le Lot C cette semaine', temps: 'Hier', icone: 'TrendingDown' },
  { id: 5, type: 'success', titre: 'Vente confirmée', message: 'Commande #F-2025-0145 payée – 250 000 FCFA', temps: 'Il y a 3h', icone: 'CheckCircle' },
];

export const activiteRecenteData = [
  { id: 1, action: 'Vente enregistrée', detail: '50 poulets – Client YAPI Thomas', montant: '175 000 FCFA', temps: '09:45', user: 'MOMBO G.', type: 'vente' },
  { id: 2, action: 'Vaccination effectuée', detail: 'Lot B – Newcastle (450 oiseaux)', montant: null, temps: '08:30', user: 'NIANZOU P.', type: 'sante' },
  { id: 3, action: 'Achat aliments', detail: '500 kg Aliment démarrage', montant: '125 000 FCFA', temps: '07:15', user: 'MOMBO G.', type: 'depense' },
  { id: 4, action: 'Mortalité signalée', detail: '3 poulets – Lot C (cause: chaleur)', montant: null, temps: '06:00', user: 'NIANZOU P.', type: 'mortalite' },
  { id: 5, action: 'Collecte d\'œufs', detail: '124 œufs – Lot poulets reproducteurs', montant: null, temps: 'Hier 17:30', user: 'MOMBO G.', type: 'reproduction' },
];

export const lotsAnimauxData = [
  { id: 'LOT-A', nom: 'Lot Poulets Chair A', espece: 'Poulet', entree: '2025-10-15', effectifInitial: 300, effectifActuel: 287, age: 105, poidsMoyen: 2.1, statut: 'actif' },
  { id: 'LOT-B', nom: 'Lot Poulets Chair B', espece: 'Poulet', entree: '2025-11-01', effectifInitial: 250, effectifActuel: 245, age: 88, poidsMoyen: 1.8, statut: 'actif' },
  { id: 'LOT-C', nom: 'Lot Pintades C', espece: 'Pintade', entree: '2025-11-20', effectifInitial: 200, effectifActuel: 188, age: 69, poidsMoyen: 1.2, statut: 'actif' },
  { id: 'LOT-D', nom: 'Lot Poulets Repro', espece: 'Poulet', entree: '2025-09-01', effectifInitial: 150, effectifActuel: 127, age: 149, poidsMoyen: 2.8, statut: 'actif' },
  { id: 'LOT-E', nom: 'Lot Dindons E', espece: 'Dindon', entree: '2025-12-01', effectifInitial: 80, effectifActuel: 78, age: 58, poidsMoyen: 3.2, statut: 'actif' },
];

export const vaccinationsData = [
  { id: 1, lot: 'LOT-A', vaccin: 'Gumboro', date: '2025-11-20', statut: 'fait', operateur: 'MOMBO G.' },
  { id: 2, lot: 'LOT-A', vaccin: 'Newcastle', date: '2026-02-28', statut: 'prevu', operateur: null },
  { id: 3, lot: 'LOT-B', vaccin: 'Newcastle', date: '2026-02-28', statut: 'prevu', operateur: null },
  { id: 4, lot: 'LOT-B', vaccin: 'Marek', date: '2025-11-05', statut: 'fait', operateur: 'NIANZOU P.' },
  { id: 5, lot: 'LOT-C', vaccin: 'Gumboro', date: '2025-12-10', statut: 'fait', operateur: 'MOMBO G.' },
  { id: 6, lot: 'LOT-D', vaccin: 'Choléra', date: '2026-03-05', statut: 'prevu', operateur: null },
];

export const ventesData = [
  { id: 'F-2025-0145', client: 'KOUADIO Brou', produit: 'Poulet vif', qte: 30, prixUnit: 3500, total: 105_000, date: '2025-01-25', statut: 'paye' },
  { id: 'F-2025-0144', client: 'YAPI Thomas', produit: 'Pintade vive', qte: 25, prixUnit: 5000, total: 125_000, date: '2025-01-24', statut: 'paye' },
  { id: 'F-2025-0143', client: 'BAMBA Fatoumata', produit: 'Poulet vif', qte: 50, prixUnit: 3500, total: 175_000, date: '2025-01-23', statut: 'en_attente' },
  { id: 'F-2025-0142', client: 'OUATTARA Lacina', produit: 'Œufs (plateau)', qte: 10, prixUnit: 3000, total: 30_000, date: '2025-01-22', statut: 'paye' },
  { id: 'F-2025-0141', client: 'TRAORE Mamadou', produit: 'Dindon vif', qte: 5, prixUnit: 12000, total: 60_000, date: '2025-01-20', statut: 'impaye' },
];

export const depensesData = [
  { id: 1, categorie: 'Alimentation', libelle: 'Aliment démarrage – 500kg', montant: 125_000, date: '2025-01-25', fournisseur: 'AGRO CÔTE D\'IVOIRE' },
  { id: 2, categorie: 'Médicaments', libelle: 'Vaccin Newcastle x10 doses', montant: 45_000, date: '2025-01-23', fournisseur: 'VET PHARMA CI' },
  { id: 3, categorie: 'Salaires', libelle: 'Salaire employés – Janvier 2025', montant: 320_000, date: '2025-01-25', fournisseur: null },
  { id: 4, categorie: 'Maintenance', libelle: 'Réparation ventilateur Bâtiment A', montant: 35_000, date: '2025-01-20', fournisseur: 'TECH SERVICES OUMÉ' },
  { id: 5, categorie: 'Transport', libelle: 'Transport poulets marché Oumé', montant: 25_000, date: '2025-01-18', fournisseur: 'TRANSPORT KOUAME' },
];

export const employesData = [
  { id: 1, nom: 'KONE Abdoulaye', poste: 'Éleveur principal', salaire: 120_000, telephone: '+225 07 12 34 56', dateEmbauche: '2024-01-15', statut: 'actif', presenceMois: 26 },
  { id: 2, nom: 'BROU Mireille', poste: 'Technicien santé animale', salaire: 100_000, telephone: '+225 05 98 76 54', dateEmbauche: '2024-03-01', statut: 'actif', presenceMois: 25 },
  { id: 3, nom: 'CAMARA Souleymane', poste: 'Responsable alimentation', salaire: 90_000, telephone: '+225 01 23 45 67', dateEmbauche: '2024-06-10', statut: 'actif', presenceMois: 24 },
  { id: 4, nom: 'DIABATE Aminata', poste: 'Agent de gestion', salaire: 80_000, telephone: '+225 07 89 01 23', dateEmbauche: '2025-01-01', statut: 'actif', presenceMois: 22 },
];

export const adminsData = [
  { id: 1, nom: 'MOMBO Gautier Oulaï', role: 'Co-Administrateur', derniereConnexion: '2025-01-25 09:30', statut: 'actif' },
  { id: 2, nom: 'NIANZOU Tandoh Phanuel', role: 'Co-Administrateur', derniereConnexion: '2025-01-25 08:15', statut: 'actif' },
];

export const oeufsMensuels = [
  { mois: 'Sep', oeufs: 890, tauxEclosion: 72 },
  { mois: 'Oct', oeufs: 1050, tauxEclosion: 75 },
  { mois: 'Nov', oeufs: 980, tauxEclosion: 71 },
  { mois: 'Déc', oeufs: 1120, tauxEclosion: 78 },
  { mois: 'Jan', oeufs: 1240, tauxEclosion: 80 },
];

export const formatMontant = (val: number): string =>
  new Intl.NumberFormat('fr-CI', { style: 'decimal', maximumFractionDigits: 0 }).format(val) + ' FCFA';

export const formatNombre = (val: number): string =>
  new Intl.NumberFormat('fr-CI', { maximumFractionDigits: 0 }).format(val);
