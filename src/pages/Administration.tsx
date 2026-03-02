import { useState } from 'react';
import {
  Shield,
  Users,
  Activity,
  Database,
  Clock,
  CheckCircle,
  AlertTriangle,
  Download,
  RefreshCw,
  Lock,
  Plus,
  Eye,
} from 'lucide-react';
import { adminsData } from '../data/mockData';

const auditLogs = [
  { id: 1, user: 'MOMBO G.', action: 'Connexion au système', module: 'Auth', ip: '192.168.1.10', date: '2025-01-25 09:30:12', type: 'info' },
  { id: 2, user: 'MOMBO G.', action: 'Vente enregistrée (F-2025-0145)', module: 'Ventes', ip: '192.168.1.10', date: '2025-01-25 09:45:33', type: 'success' },
  { id: 3, user: 'NIANZOU P.', action: 'Vaccination LOT-B enregistrée', module: 'Santé', ip: '192.168.1.12', date: '2025-01-25 08:30:05', type: 'success' },
  { id: 4, user: 'MOMBO G.', action: 'Dépense ajoutée (Aliments)', module: 'Dépenses', ip: '192.168.1.10', date: '2025-01-25 07:15:22', type: 'info' },
  { id: 5, user: 'NIANZOU P.', action: 'Mortalité signalée (3 animaux)', module: 'Animaux', ip: '192.168.1.12', date: '2025-01-25 06:00:44', type: 'warning' },
  { id: 6, user: 'MOMBO G.', action: 'Rapport mensuel exporté', module: 'Rapports', ip: '192.168.1.10', date: '2025-01-24 17:45:01', type: 'info' },
];

const backups = [
  { id: 1, nom: 'backup_2025_01_25_03h00', taille: '12.4 MB', date: '2025-01-25 03:00', statut: 'succes' },
  { id: 2, nom: 'backup_2025_01_24_03h00', taille: '12.1 MB', date: '2025-01-24 03:00', statut: 'succes' },
  { id: 3, nom: 'backup_2025_01_23_03h00', taille: '11.9 MB', date: '2025-01-23 03:00', statut: 'succes' },
  { id: 4, nom: 'backup_2025_01_22_03h00', taille: '11.8 MB', date: '2025-01-22 03:00', statut: 'succes' },
];

function SysCard({ icon: Icon, label, value, sub, color, bg }: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string; value: string; sub?: string; color: string; bg: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
        <Icon size={18} className={color} />
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-slate-500 text-sm mt-0.5">{label}</p>
      {sub && <p className="text-slate-400 text-[10px] mt-1">{sub}</p>}
    </div>
  );
}

export default function Administration() {
  const [activeTab, setActiveTab] = useState<'admins' | 'audit' | 'backups'>('admins');

  return (
    <div className="space-y-6">
      {/* System stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <SysCard icon={Shield} label="Administrateurs" value="2" sub="Co-gestionnaires actifs" color="text-green-600" bg="bg-green-50" />
        <SysCard icon={Activity} label="Dernière activité" value="Aujourd'hui" sub="09:45 – MOMBO G." color="text-blue-600" bg="bg-blue-50" />
        <SysCard icon={Database} label="Sauvegardes" value="30" sub="Dernier: 03h00" color="text-amber-600" bg="bg-amber-50" />
        <SysCard icon={Clock} label="Uptime système" value="99.8%" sub="30 derniers jours" color="text-purple-600" bg="bg-purple-50" />
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex bg-slate-100 rounded-xl p-1 gap-1">
            {([
              { id: 'admins', label: 'Administrateurs', icon: Users },
              { id: 'audit', label: "Journal d'audit", icon: Activity },
              { id: 'backups', label: 'Sauvegardes', icon: Database },
            ] as const).map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === tab.id ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <tab.icon size={13} />
                {tab.label}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
            {activeTab === 'admins' ? <><Plus size={14} /> Ajouter compte</> :
             activeTab === 'backups' ? <><RefreshCw size={14} /> Sauvegarde manuelle</> :
             <><Download size={14} /> Exporter</>}
          </button>
        </div>

        {/* Admins tab */}
        {activeTab === 'admins' && (
          <div className="p-5 space-y-4">
            {adminsData.map(admin => (
              <div key={admin.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3d8b3d] to-[#163a1b] flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-sm">
                    {admin.nom.split(' ').slice(-2).map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800">{admin.nom}</p>
                  <p className="text-slate-500 text-sm">{admin.role}</p>
                  <p className="text-slate-400 text-xs mt-1 flex items-center gap-1">
                    <Clock size={10} /> Dernière connexion: {admin.derniereConnexion}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="badge-success text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle size={9} /> Actif
                  </span>
                  <button className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg" title="Voir profil">
                    <Eye size={15} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg" title="Réinitialiser mot de passe">
                    <Lock size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Audit log tab */}
        {activeTab === 'audit' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {['Utilisateur', 'Action', 'Module', 'Adresse IP', 'Date & Heure', 'Type'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {auditLogs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                          <span className="text-green-700 text-[9px] font-bold">{log.user.split('.')[0][0]}</span>
                        </div>
                        <span className="text-slate-700 font-medium">{log.user}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{log.action}</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                        {log.module}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-500">{log.ip}</td>
                    <td className="px-4 py-3.5 text-slate-500">{log.date}</td>
                    <td className="px-4 py-3.5">
                      <span className={`flex items-center gap-1 w-fit text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        log.type === 'success' ? 'badge-success' :
                        log.type === 'warning' ? 'badge-warning' : 'badge-info'
                      }`}>
                        {log.type === 'success' ? <CheckCircle size={8} /> :
                         log.type === 'warning' ? <AlertTriangle size={8} /> : null}
                        {log.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Backups tab */}
        {activeTab === 'backups' && (
          <div className="p-5 space-y-3">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3 mb-4">
              <CheckCircle size={16} className="text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-700 text-sm">Sauvegarde automatique active</p>
                <p className="text-green-600 text-xs mt-0.5">Sauvegarde planifiée chaque jour à 03h00 du matin. Rétention: 30 jours.</p>
              </div>
            </div>
            {backups.map(b => (
              <div key={b.id} className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center shrink-0">
                  <Database size={16} className="text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs font-semibold text-slate-700 truncate">{b.nom}</p>
                  <p className="text-slate-400 text-[10px] mt-0.5">{b.taille} · {b.date}</p>
                </div>
                <span className="badge-success text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                  <CheckCircle size={9} /> OK
                </span>
                <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors shrink-0">
                  <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
