import { useState } from 'react';
import { Plus, Search, FileText, ShoppingCart, TrendingUp, AlertCircle, Download, Eye } from 'lucide-react';
import { ventesData, formatMontant, formatNombre } from '../data/mockData';

export default function Sales() {
  const [search, setSearch] = useState('');
  const [filterStatut, setFilterStatut] = useState<'tous' | 'paye' | 'en_attente' | 'impaye'>('tous');

  const filtered = ventesData.filter(v => {
    const matchSearch = v.client.toLowerCase().includes(search.toLowerCase()) ||
      v.id.toLowerCase().includes(search.toLowerCase());
    const matchStatut = filterStatut === 'tous' || v.statut === filterStatut;
    return matchSearch && matchStatut;
  });

  const totalRevenu = ventesData.filter(v => v.statut === 'paye').reduce((s, v) => s + v.total, 0);
  const totalImpaye = ventesData.filter(v => v.statut !== 'paye').reduce((s, v) => s + v.total, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'CA total (payé)', value: formatMontant(totalRevenu), color: 'text-green-600', bg: 'bg-green-50', icon: TrendingUp },
          { label: 'Montant impayé', value: formatMontant(totalImpaye), color: 'text-red-500', bg: 'bg-red-50', icon: AlertCircle },
          { label: 'Ventes ce mois', value: String(ventesData.length), color: 'text-blue-600', bg: 'bg-blue-50', icon: ShoppingCart },
          { label: 'Factures émises', value: '145', color: 'text-amber-600', bg: 'bg-amber-50', icon: FileText },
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

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-800">Registre des Ventes</h3>
            <p className="text-slate-400 text-xs mt-0.5">{filtered.length} transaction(s)</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Client ou facture..."
                className="pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 w-44"
              />
            </div>
            <select
              value={filterStatut}
              onChange={e => setFilterStatut(e.target.value as typeof filterStatut)}
              className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 bg-white"
            >
              <option value="tous">Tous</option>
              <option value="paye">Payés</option>
              <option value="en_attente">En attente</option>
              <option value="impaye">Impayés</option>
            </select>
            <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
              <Download size={14} /> Exporter
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
              <Plus size={14} /> Nouvelle vente
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['N° Facture', 'Client', 'Produit', 'Qté', 'Prix unit.', 'Total', 'Date', 'Statut', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(v => (
                <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3.5">
                    <span className="font-mono text-xs font-semibold text-[#3d8b3d]">{v.id}</span>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-slate-800">{v.client}</td>
                  <td className="px-4 py-3.5 text-slate-500">{v.produit}</td>
                  <td className="px-4 py-3.5 text-slate-700">{v.qte}</td>
                  <td className="px-4 py-3.5 text-slate-600">{formatNombre(v.prixUnit)} F</td>
                  <td className="px-4 py-3.5 font-semibold text-slate-800">{formatMontant(v.total)}</td>
                  <td className="px-4 py-3.5 text-slate-500">{new Date(v.date).toLocaleDateString('fr-FR')}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      v.statut === 'paye' ? 'badge-success' :
                      v.statut === 'en_attente' ? 'badge-warning' : 'badge-danger'
                    }`}>
                      {v.statut === 'paye' ? 'Payé' : v.statut === 'en_attente' ? 'En attente' : 'Impayé'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg" title="Voir facture">
                        <Eye size={13} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg" title="Télécharger PDF">
                        <Download size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Total affiché: <strong className="text-green-600">
            {formatMontant(filtered.reduce((s, v) => s + v.total, 0))}
          </strong></span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50" disabled>Précédent</button>
            <span className="px-3 py-1.5 bg-green-600 text-white rounded-lg font-semibold">1</span>
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50" disabled>Suivant</button>
          </div>
        </div>
      </div>
    </div>
  );
}
