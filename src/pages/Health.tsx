import { useState } from 'react';
import { Plus, Search, CheckCircle, Clock, AlertTriangle, Syringe, Calendar } from 'lucide-react';
import { vaccinationsData } from '../data/mockData';

export default function Health() {
  const [tab, setTab] = useState<'calendrier' | 'historique'>('calendrier');
  const [search, setSearch] = useState('');

  const aVenir = vaccinationsData.filter(v => v.statut === 'prevu');
  const effectues = vaccinationsData.filter(v => v.statut === 'fait');

  const filtered = vaccinationsData.filter(v =>
    v.vaccin.toLowerCase().includes(search.toLowerCase()) ||
    v.lot.toLowerCase().includes(search.toLowerCase())
  );

  const upcomingVaccins = [
    { lot: 'LOT-A', vaccin: 'Newcastle', date: '2026-02-28', jours: 3, urgence: 'haute' },
    { lot: 'LOT-B', vaccin: 'Newcastle', date: '2026-02-28', jours: 3, urgence: 'haute' },
    { lot: 'LOT-D', vaccin: 'Choléra', date: '2026-03-05', jours: 8, urgence: 'normale' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Vaccinations effectuées', value: String(effectues.length), color: 'text-green-600', icon: CheckCircle, bg: 'bg-green-50' },
          { label: 'À venir (planifiées)', value: String(aVenir.length), color: 'text-amber-600', icon: Clock, bg: 'bg-amber-50' },
          { label: 'Alertes vaccination', value: '2', color: 'text-red-500', icon: AlertTriangle, bg: 'bg-red-50' },
          { label: 'Produits utilisés', value: '4', color: 'text-blue-600', icon: Syringe, bg: 'bg-blue-50' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon size={18} className={s.color} />
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-500 text-sm mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Upcoming vaccinations */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-1">Vaccinations imminentes</h3>
        <p className="text-slate-400 text-xs mb-4">Rappels automatiques basés sur le calendrier vaccinal</p>
        <div className="space-y-3">
          {upcomingVaccins.map((v, i) => (
            <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border ${
              v.urgence === 'haute' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'
            }`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                v.urgence === 'haute' ? 'bg-red-100' : 'bg-amber-100'
              }`}>
                <Syringe size={18} className={v.urgence === 'haute' ? 'text-red-600' : 'text-amber-600'} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm">{v.lot} — Vaccin {v.vaccin}</p>
                <p className="text-slate-500 text-xs mt-0.5">
                  Prévu le {new Date(v.date).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                  v.urgence === 'haute' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  Dans {v.jours} jours
                </span>
              </div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 hover:bg-slate-50 shrink-0">
                <CheckCircle size={12} className="text-green-600" /> Marquer fait
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="font-semibold text-slate-800">Calendrier Vaccinal</h3>
              <p className="text-slate-400 text-xs mt-0.5">Tous les lots</p>
            </div>
            <div className="flex bg-slate-100 rounded-xl p-1">
              <button
                onClick={() => setTab('calendrier')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab === 'calendrier' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
              >
                Calendrier
              </button>
              <button
                onClick={() => setTab('historique')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${tab === 'historique' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
              >
                Historique
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher..."
                className="pl-8 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 w-44"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
              <Plus size={14} /> Planifier
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Lot', 'Vaccin', 'Date prévue', 'Statut', 'Opérateur'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(v => (
                <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3.5 font-semibold text-slate-700">{v.lot}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center">
                        <Syringe size={11} className="text-blue-600" />
                      </div>
                      <span className="text-slate-700">{v.vaccin}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Calendar size={12} />
                      {new Date(v.date).toLocaleDateString('fr-FR')}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      v.statut === 'fait' ? 'badge-success' : 'badge-warning'
                    }`}>
                      {v.statut === 'fait'
                        ? <><CheckCircle size={9} /> Effectué</>
                        : <><Clock size={9} /> Planifié</>
                      }
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">
                    {v.operateur ?? <span className="text-slate-300 italic">—</span>}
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
