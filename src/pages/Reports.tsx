import { Download, FileText, BarChart3, PieChart as PieIcon, Calendar } from 'lucide-react';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { revenueChartData, formatMontant } from '../data/mockData';

const reportTypes = [
  { id: 'mensuel', label: 'Rapport mensuel', desc: 'Synthèse complète du mois en cours', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'annuel', label: 'Rapport annuel', desc: 'Bilan complet exercice 2025', icon: BarChart3, color: 'text-green-600', bg: 'bg-green-50' },
  { id: 'lot', label: 'Rapport par lot', desc: 'Performance et rentabilité par lot', icon: PieIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
  { id: 'financier', label: 'Compte d\'exploitation', desc: 'Revenus, dépenses et bénéfice net', icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
];

const perfData = [
  { lot: 'LOT A', revenus: 980_000, cout: 420_000, benet: 560_000 },
  { lot: 'LOT B', revenus: 860_000, cout: 380_000, benet: 480_000 },
  { lot: 'LOT C', revenus: 720_000, cout: 310_000, benet: 410_000 },
  { lot: 'LOT D', revenus: 650_000, cout: 290_000, benet: 360_000 },
  { lot: 'LOT E', revenus: 480_000, cout: 220_000, benet: 260_000 },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      {/* Report types */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {reportTypes.map(r => (
          <button key={r.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-left card-hover group">
            <div className={`w-10 h-10 ${r.bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <r.icon size={18} className={r.color} />
            </div>
            <p className="font-semibold text-slate-800 text-sm">{r.label}</p>
            <p className="text-slate-400 text-xs mt-1">{r.desc}</p>
            <div className="flex items-center gap-1.5 mt-3 text-[#3d8b3d] text-xs font-medium">
              <Download size={12} />
              Générer PDF / Excel
            </div>
          </button>
        ))}
      </div>

      {/* Summary numbers */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-1">Compte d'exploitation — Janvier 2025</h3>
        <p className="text-slate-400 text-xs mb-5">Synthèse financière du mois</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Total Revenus', value: formatMontant(2_450_000), color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Total Dépenses', value: formatMontant(550_000), color: 'text-red-500', bg: 'bg-red-50' },
            { label: 'Masse Salariale', value: formatMontant(320_000), color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Bénéfice Net', value: formatMontant(1_580_000), color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Marge nette', value: '64.5%', color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'IC Moyen', value: '1.82', color: 'text-slate-700', bg: 'bg-slate-50' },
          ].map(s => (
            <div key={s.label} className={`${s.bg} rounded-xl p-4`}>
              <p className="text-slate-500 text-[10px] uppercase tracking-wide font-semibold">{s.label}</p>
              <p className={`font-bold text-base mt-1 ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-1">Évolution Revenus vs Dépenses</h3>
          <p className="text-slate-400 text-xs mb-5">6 derniers mois</p>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={revenueChartData}>
              <defs>
                <linearGradient id="colorRevG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3d8b3d" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3d8b3d" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorDepG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`} />
              <Tooltip formatter={(v: number | undefined) => v !== undefined ? formatMontant(v) : ''} />
              <Legend />
              <Area type="monotone" dataKey="revenus" name="Revenus" stroke="#3d8b3d" strokeWidth={2.5} fill="url(#colorRevG)" dot={false} />
              <Area type="monotone" dataKey="depenses" name="Dépenses" stroke="#ef4444" strokeWidth={2.5} fill="url(#colorDepG)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-1">Performance par Lot</h3>
          <p className="text-slate-400 text-xs mb-5">Revenus, coûts et bénéfice net</p>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={perfData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="lot" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={(v) => `${(v / 1_000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number | undefined) => v !== undefined ? formatMontant(v) : ''} />
              <Legend />
              <Bar dataKey="revenus" name="Revenus" fill="#3d8b3d" radius={[4, 4, 0, 0]} maxBarSize={18} />
              <Bar dataKey="cout" name="Coûts" fill="#d4a843" radius={[4, 4, 0, 0]} maxBarSize={18} />
              <Bar dataKey="benet" name="Bénéfice" fill="#60a5fa" radius={[4, 4, 0, 0]} maxBarSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Export section */}
      <div className="bg-gradient-to-r from-[#163a1b] to-[#2d6b2d] rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg">Exporter les rapports</h3>
            <p className="text-white/70 text-sm mt-1">Générez des rapports PDF ou Excel prêts à imprimer</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white text-[#163a1b] rounded-xl text-sm font-semibold hover:bg-white/90 transition-all">
              <Download size={15} />
              Export PDF
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-[#d4a843] text-white rounded-xl text-sm font-semibold hover:bg-[#c9973a] transition-all">
              <Download size={15} />
              Export Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
