import { useState } from 'react';
import { Plus, Search, Receipt, TrendingDown, Wallet } from 'lucide-react';
import { depensesData, formatMontant } from '../data/mockData';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const categories = ['Alimentation', 'Médicaments', 'Salaires', 'Maintenance', 'Transport', 'Autre'];

const categoriesColors: Record<string, string> = {
  Alimentation: '#3d8b3d',
  Médicaments: '#5fa35f',
  Salaires: '#d4a843',
  Maintenance: '#94a3b8',
  Transport: '#60a5fa',
  Autre: '#c084fc',
};

export default function Expenses() {
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('Toutes');

  const filtered = depensesData.filter(d => {
    const matchSearch = d.libelle.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'Toutes' || d.categorie === filterCat;
    return matchSearch && matchCat;
  });

  const totalDepenses = depensesData.reduce((s, d) => s + d.montant, 0);

  const pieData = categories.map(cat => ({
    name: cat,
    value: depensesData.filter(d => d.categorie === cat).reduce((s, d) => s + d.montant, 0),
  })).filter(d => d.value > 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mb-3">
            <TrendingDown size={18} className="text-red-500" />
          </div>
          <p className="text-2xl font-bold text-red-500">{formatMontant(totalDepenses)}</p>
          <p className="text-slate-500 text-sm mt-0.5">Total dépenses ce mois</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center mb-3">
            <Wallet size={18} className="text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-amber-600">{formatMontant(320_000)}</p>
          <p className="text-slate-500 text-sm mt-0.5">Dépenses de salaires</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mb-3">
            <Receipt size={18} className="text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">{depensesData.length}</p>
          <p className="text-slate-500 text-sm mt-0.5">Entrées ce mois</p>
        </div>
      </div>

      {/* Chart + table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Pie chart */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-semibold text-slate-800 mb-1">Répartition par catégorie</h3>
          <p className="text-slate-400 text-xs mb-4">Ce mois</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" paddingAngle={3}>
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={categoriesColors[entry.name] ?? '#94a3b8'} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number | undefined) => v !== undefined ? formatMontant(v) : ''} />
              <Legend iconType="circle" iconSize={8} formatter={v => <span className="text-xs text-slate-600">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-slate-800">Liste des Dépenses</h3>
              <p className="text-slate-400 text-xs mt-0.5">{filtered.length} entrée(s)</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Libellé..."
                  className="pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 w-40"
                />
              </div>
              <select
                value={filterCat}
                onChange={e => setFilterCat(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none bg-white"
              >
                <option>Toutes</option>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
              <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
                <Plus size={14} /> Ajouter
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {['Catégorie', 'Libellé', 'Montant', 'Date', 'Fournisseur'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map(d => (
                  <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: categoriesColors[d.categorie] ?? '#94a3b8' }}
                        />
                        <span className="text-xs font-medium text-slate-600">{d.categorie}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-700 font-medium">{d.libelle}</td>
                    <td className="px-4 py-3.5 font-semibold text-red-600">{formatMontant(d.montant)}</td>
                    <td className="px-4 py-3.5 text-slate-500">{new Date(d.date).toLocaleDateString('fr-FR')}</td>
                    <td className="px-4 py-3.5 text-slate-500">{d.fournisseur ?? <span className="italic text-slate-300">—</span>}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t border-slate-200">
                  <td colSpan={2} className="px-4 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">Total affiché</td>
                  <td className="px-4 py-3 font-bold text-red-600">{formatMontant(filtered.reduce((s, d) => s + d.montant, 0))}</td>
                  <td colSpan={2}></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
