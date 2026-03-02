import { Plus, Egg, TrendingUp, Calendar, BarChart2 } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { oeufsMensuels, formatNombre } from '../data/mockData';

const couchesData = [
  { id: 1, lot: 'LOT-D', type: 'Poulet reproducteur', effectif: 127, anneePonte: 78, collecteAuj: 98, collecteTotal: 3420, tauxEclosion: 80 },
];

const incubationsData = [
  { id: 1, lot: 'LOT-D', dateEntree: '2025-12-10', nbOeufs: 150, nbEclos: 118, tauxEclosion: 78.7, statut: 'termine' },
  { id: 2, lot: 'LOT-D', dateEntree: '2026-01-05', nbOeufs: 180, nbEclos: null, tauxEclosion: null, statut: 'en_cours' },
  { id: 3, lot: 'LOT-D', dateEntree: '2026-01-20', nbOeufs: 200, nbEclos: null, tauxEclosion: null, statut: 'planifie' },
];

const dailyEggs = [
  { jour: 'Lun', oeufs: 92 },
  { jour: 'Mar', oeufs: 98 },
  { jour: 'Mer', oeufs: 88 },
  { jour: 'Jeu', oeufs: 105 },
  { jour: 'Ven', oeufs: 112 },
  { jour: 'Sam', oeufs: 95 },
  { jour: 'Dim', oeufs: 98 },
];

export default function Reproduction() {
  const totalMois = oeufsMensuels[oeufsMensuels.length - 1].oeufs;
  const tauxMoyenEclosion = oeufsMensuels.reduce((s, m) => s + m.tauxEclosion, 0) / oeufsMensuels.length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Œufs collectés ce mois', value: formatNombre(totalMois), color: 'text-purple-600', bg: 'bg-purple-50', icon: Egg },
          { label: 'Taux d\'éclosion moyen', value: `${tauxMoyenEclosion.toFixed(1)}%`, color: 'text-green-600', bg: 'bg-green-50', icon: TrendingUp },
          { label: 'Incubations en cours', value: '1', color: 'text-blue-600', bg: 'bg-blue-50', icon: Calendar },
          { label: 'Collecte aujourd\'hui', value: '98', color: 'text-amber-600', bg: 'bg-amber-50', icon: BarChart2 },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
              <s.icon size={18} className={s.color} />
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 text-sm mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-1">Production mensuelle d'œufs</h3>
          <p className="text-slate-400 text-xs mb-5">Évolution sur 5 mois + taux d'éclosion</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={oeufsMensuels}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="oeufs" name="Œufs" stroke="#a855f7" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line yAxisId="right" type="monotone" dataKey="tauxEclosion" name="Éclosion (%)" stroke="#3d8b3d" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-1">Collecte quotidienne</h3>
          <p className="text-slate-400 text-xs mb-5">Cette semaine</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailyEggs}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="jour" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`${v} œufs`, 'Collecte']} />
              <Bar dataKey="oeufs" fill="#a855f7" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Lot reproducteurs */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-800">Lots Reproducteurs</h3>
            <p className="text-slate-400 text-xs mt-0.5">{couchesData.length} lot(s) en ponte active</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
            <Plus size={14} /> Saisir collecte
          </button>
        </div>
        {couchesData.map(lot => (
          <div key={lot.id} className="p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center shrink-0">
              <Egg size={22} className="text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-slate-800">{lot.lot} – {lot.type}</p>
                <span className="badge-success text-[10px] font-semibold px-2 py-0.5 rounded-full">Actif</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                {[
                  { label: 'Effectif poules', value: lot.effectif },
                  { label: 'En ponte', value: `${lot.anneePonte}%` },
                  { label: "Œufs collectés (total)", value: formatNombre(lot.collecteTotal) },
                  { label: "Taux d'éclosion", value: `${lot.tauxEclosion}%` },
                ].map(s => (
                  <div key={s.label} className="bg-slate-50 rounded-xl p-3">
                    <p className="text-slate-500 text-[10px]">{s.label}</p>
                    <p className="font-bold text-slate-800 text-sm mt-0.5">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Incubations */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-800">Suivi des Incubations</h3>
            <p className="text-slate-400 text-xs mt-0.5">{incubationsData.length} cycles enregistrés</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-purple-600 text-white rounded-xl text-sm hover:bg-purple-700">
            <Plus size={14} /> Nouvelle incubation
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Lot', 'Date mise en couveuse', 'Œufs mis', 'Éclos', 'Taux', 'Statut'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {incubationsData.map(inc => (
                <tr key={inc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3.5 font-semibold text-slate-700">{inc.lot}</td>
                  <td className="px-4 py-3.5 text-slate-500">{new Date(inc.dateEntree).toLocaleDateString('fr-FR')}</td>
                  <td className="px-4 py-3.5 font-semibold text-slate-800">{inc.nbOeufs}</td>
                  <td className="px-4 py-3.5">{inc.nbEclos ?? <span className="text-slate-300 italic">—</span>}</td>
                  <td className="px-4 py-3.5">
                    {inc.tauxEclosion
                      ? <span className="font-semibold text-green-600">{inc.tauxEclosion}%</span>
                      : <span className="text-slate-300 italic">—</span>
                    }
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      inc.statut === 'termine' ? 'badge-success' :
                      inc.statut === 'en_cours' ? 'badge-info' : 'badge-neutral'
                    }`}>
                      {inc.statut === 'termine' ? 'Terminé' : inc.statut === 'en_cours' ? 'En cours' : 'Planifié'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
