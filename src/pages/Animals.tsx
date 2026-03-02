import { useState } from 'react';
import { Plus, Search, Filter, Eye, Edit2, Trash2, Bird, TrendingDown, TrendingUp, Calendar } from 'lucide-react';
import { lotsAnimauxData, formatNombre } from '../data/mockData';

function StatCard({ label, value, sub, color }: { label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
      <p className="text-slate-500 text-sm">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
      {sub && <p className="text-slate-400 text-xs mt-0.5">{sub}</p>}
    </div>
  );
}

export default function Animals() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = lotsAnimauxData.filter(lot =>
    lot.nom.toLowerCase().includes(search.toLowerCase()) ||
    lot.espece.toLowerCase().includes(search.toLowerCase())
  );

  const totalEffectif = lotsAnimauxData.reduce((sum, l) => sum + l.effectifActuel, 0);
  const totalMortalite = lotsAnimauxData.reduce((sum, l) => sum + (l.effectifInitial - l.effectifActuel), 0);
  const tauxMortaliteGlobal = ((totalMortalite / lotsAnimauxData.reduce((s, l) => s + l.effectifInitial, 0)) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Effectif total" value={formatNombre(totalEffectif)} sub="animaux vivants" color="text-green-600" />
        <StatCard label="Lots actifs" value="5" sub="bâtiments occupés" color="text-blue-600" />
        <StatCard label="Mortalités totales" value={String(totalMortalite)} sub="depuis l'entrée" color="text-red-500" />
        <StatCard label="Taux mortalité" value={`${tauxMortaliteGlobal}%`} sub="global tous lots" color="text-amber-600" />
      </div>

      {/* Table card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-800">Gestion des Lots</h3>
            <p className="text-slate-400 text-xs mt-0.5">{filtered.length} lots enregistrés</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher un lot..."
                className="pl-8 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 w-48"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
              <Filter size={14} /> Filtrer
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
              <Plus size={14} /> Nouveau lot
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Lot', 'Espèce', 'Date entrée', 'Effectif initial', 'Effectif actuel', 'Âge (j)', 'Poids moy.', 'Mortalité', 'Statut', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(lot => {
                const mortalite = lot.effectifInitial - lot.effectifActuel;
                const tauxMort = ((mortalite / lot.effectifInitial) * 100).toFixed(1);
                return (
                  <tr
                    key={lot.id}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${selected === lot.id ? 'bg-green-50' : ''}`}
                    onClick={() => setSelected(selected === lot.id ? null : lot.id)}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-green-50 flex items-center justify-center">
                          <Bird size={13} className="text-green-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-xs">{lot.id}</p>
                          <p className="text-slate-500 text-[10px]">{lot.nom}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{lot.espece}</td>
                    <td className="px-4 py-3.5 text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar size={11} className="text-slate-400" />
                        {new Date(lot.entree).toLocaleDateString('fr-FR')}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-700">{lot.effectifInitial}</td>
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-green-600">{lot.effectifActuel}</span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{lot.age} j</td>
                    <td className="px-4 py-3.5 text-slate-600">{lot.poidsMoyen} kg</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        {mortalite > 10
                          ? <TrendingDown size={12} className="text-red-500" />
                          : <TrendingUp size={12} className="text-green-500" />
                        }
                        <span className={`text-xs font-semibold ${mortalite > 10 ? 'text-red-500' : 'text-slate-600'}`}>
                          {mortalite} ({tauxMort}%)
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="badge-success text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        Actif
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye size={13} />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                          <Edit2 size={13} />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Affichage de {filtered.length} lot(s)</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40" disabled>Précédent</button>
            <span className="px-3 py-1.5 bg-green-600 text-white rounded-lg font-semibold">1</span>
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40" disabled>Suivant</button>
          </div>
        </div>
      </div>
    </div>
  );
}
