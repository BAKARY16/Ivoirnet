import { useState } from 'react';
import { Plus, Search, User, Clock, CheckCircle, Edit2, Trash2, PhoneCall } from 'lucide-react';
import { employesData, formatMontant } from '../data/mockData';

const joursTravailMois = 26;

export default function Employees() {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = employesData.filter(e =>
    e.nom.toLowerCase().includes(search.toLowerCase()) ||
    e.poste.toLowerCase().includes(search.toLowerCase())
  );

  const totalSalaires = employesData.reduce((s, e) => s + e.salaire, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Employés actifs', value: String(employesData.length), color: 'text-green-600', bg: 'bg-green-50', icon: User },
          { label: 'Masse salariale', value: formatMontant(totalSalaires), color: 'text-amber-600', bg: 'bg-amber-50', icon: CheckCircle },
          { label: 'Présence moy. (/26j)', value: `${Math.round(employesData.reduce((s, e) => s + e.presenceMois, 0) / employesData.length)} j`, color: 'text-blue-600', bg: 'bg-blue-50', icon: Clock },
          { label: 'Absences ce mois', value: '8 j', color: 'text-red-500', bg: 'bg-red-50', icon: User },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
              <s.icon size={18} className={s.color} />
            </div>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 text-sm mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Employees table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-800">Liste des Employés</h3>
            <p className="text-slate-400 text-xs mt-0.5">{filtered.length} employé(s)</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Nom ou poste..."
                className="pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 w-44"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
              <Plus size={14} /> Ajouter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Employé', 'Poste', 'Téléphone', 'Embauche', 'Présences', 'Salaire brut', 'Salaire calculé', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(e => {
                const salaireCalcule = Math.round((e.presenceMois / joursTravailMois) * e.salaire);
                const tauxPresence = Math.round((e.presenceMois / joursTravailMois) * 100);
                return (
                  <tr
                    key={e.id}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${selectedId === e.id ? 'bg-green-50' : ''}`}
                    onClick={() => setSelectedId(selectedId === e.id ? null : e.id)}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shrink-0">
                          <span className="text-white text-[10px] font-bold">
                            {e.nom.split(' ').map(n => n[0]).slice(0, 2).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-xs">{e.nom}</p>
                          <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${e.statut === 'actif' ? 'badge-success' : 'badge-neutral'}`}>
                            {e.statut}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{e.poste}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 text-slate-500 text-xs">
                        <PhoneCall size={10} />
                        {e.telephone}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 text-xs">{new Date(e.dateEmbauche).toLocaleDateString('fr-FR')}</td>
                    <td className="px-4 py-3.5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-700 text-xs font-semibold">{e.presenceMois}/{joursTravailMois} j</span>
                          <span className={`text-[10px] font-bold ${tauxPresence >= 90 ? 'text-green-600' : tauxPresence >= 75 ? 'text-amber-600' : 'text-red-500'}`}>
                            {tauxPresence}%
                          </span>
                        </div>
                        <div className="w-20 bg-slate-100 rounded-full h-1.5 mt-1">
                          <div
                            className={`h-1.5 rounded-full ${tauxPresence >= 90 ? 'bg-green-500' : tauxPresence >= 75 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${tauxPresence}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">{formatMontant(e.salaire)}</td>
                    <td className="px-4 py-3.5">
                      <span className={`font-bold text-sm ${salaireCalcule < e.salaire ? 'text-amber-600' : 'text-green-600'}`}>
                        {formatMontant(salaireCalcule)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg" onClick={ev => ev.stopPropagation()}>
                          <Edit2 size={13} />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg" onClick={ev => ev.stopPropagation()}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-50 border-t border-slate-200">
                <td colSpan={5} className="px-4 py-3 text-xs font-semibold text-slate-600 uppercase">Total masse salariale</td>
                <td className="px-4 py-3 font-bold text-slate-800">{formatMontant(totalSalaires)}</td>
                <td className="px-4 py-3 font-bold text-green-600">
                  {formatMontant(filtered.reduce((s, e) => {
                    const sc = Math.round((e.presenceMois / joursTravailMois) * e.salaire);
                    return s + sc;
                  }, 0))}
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
