import { useState } from 'react';
import { Plus, AlertTriangle, Package, Wheat, ShoppingCart, BarChart2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { feedConsumptionData } from '../data/mockData';

const stockItems = [
  { id: 1, produit: 'Aliment démarrage (0-3 sem)', stock: 320, seuil: 400, unite: 'kg', fournisseur: 'AGRO CI', prixKg: 250, statut: 'critique' },
  { id: 2, produit: 'Aliment croissance (3-6 sem)', stock: 530, seuil: 300, unite: 'kg', fournisseur: 'AGRO CI', prixKg: 220, statut: 'ok' },
  { id: 3, produit: 'Aliment finition (6 sem+)', stock: 0, seuil: 200, unite: 'kg', fournisseur: 'AGRO CI', prixKg: 210, statut: 'rupture' },
  { id: 4, produit: 'Aliment ponte / reproducteurs', stock: 180, seuil: 150, unite: 'kg', fournisseur: 'VET NUTRI', prixKg: 280, statut: 'ok' },
  { id: 5, produit: 'Complément minéral', stock: 45, seuil: 50, unite: 'kg', fournisseur: 'VET PHARMA', prixKg: 1200, statut: 'bas' },
];

function StockBar({ stock, seuil }: { stock: number; seuil: number }) {
  const pct = Math.min((stock / (seuil * 2)) * 100, 100);
  const color = stock === 0 ? 'bg-red-500' : stock < seuil ? 'bg-amber-500' : 'bg-green-500';
  return (
    <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1">
      <div className={`h-1.5 rounded-full ${color} transition-all`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export default function Feed() {
  const [activeTab, setActiveTab] = useState<'stock' | 'consommation'>('stock');

  const stockCritique = stockItems.filter(s => s.statut === 'critique' || s.statut === 'rupture').length;
  const valeurStock = stockItems.reduce((sum, s) => sum + (s.stock * s.prixKg), 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center mb-3">
            <Package size={18} className="text-amber-600" />
          </div>
          <p className="text-2xl font-bold text-slate-800">{stockItems.reduce((s, i) => s + i.stock, 0)} kg</p>
          <p className="text-slate-500 text-sm mt-0.5">Stock total disponible</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mb-3">
            <AlertTriangle size={18} className="text-red-500" />
          </div>
          <p className="text-2xl font-bold text-red-500">{stockCritique}</p>
          <p className="text-slate-500 text-sm mt-0.5">Produits en alerte</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mb-3">
            <ShoppingCart size={18} className="text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">{new Intl.NumberFormat('fr-CI').format(valeurStock)} F</p>
          <p className="text-slate-500 text-sm mt-0.5">Valeur du stock</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mb-3">
            <BarChart2 size={18} className="text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-blue-600">1.82</p>
          <p className="text-slate-500 text-sm mt-0.5">IC moyen (tous lots)</p>
        </div>
      </div>

      {/* Alert banner if critical */}
      {stockCritique > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-700 text-sm">Alerte stock critique</p>
            <p className="text-red-600 text-xs mt-0.5">
              {stockCritique} produit(s) nécessitent un réapprovisionnement urgent.
              L'aliment démarrage passe sous le seuil minimum et l'aliment finition est en rupture totale.
            </p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold text-slate-800">Gestion de l'Alimentation</h3>
            <div className="flex bg-slate-100 rounded-xl p-1">
              {(['stock', 'consommation'] as const).map(t => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${activeTab === t ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
                >
                  {t === 'stock' ? 'Stock' : 'Consommation'}
                </button>
              ))}
            </div>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-2 bg-[#3d8b3d] text-white rounded-xl text-sm hover:bg-[#2d6b2d]">
            <Plus size={14} /> {activeTab === 'stock' ? 'Réapprovisionner' : 'Saisir consommation'}
          </button>
        </div>

        {activeTab === 'stock' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {['Produit', 'Stock actuel', 'Seuil alerte', 'Fournisseur', 'Prix/kg', 'Statut'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stockItems.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                          item.statut === 'rupture' ? 'bg-red-50' :
                          item.statut === 'critique' ? 'bg-amber-50' : 'bg-green-50'
                        }`}>
                          <Wheat size={13} className={
                            item.statut === 'rupture' ? 'text-red-500' :
                            item.statut === 'critique' ? 'text-amber-600' : 'text-green-600'
                          } />
                        </div>
                        <span className="font-medium text-slate-700">{item.produit}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div>
                        <p className={`font-bold text-sm ${
                          item.stock === 0 ? 'text-red-500' :
                          item.stock < item.seuil ? 'text-amber-600' : 'text-green-600'
                        }`}>{item.stock} {item.unite}</p>
                        <StockBar stock={item.stock} seuil={item.seuil} />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">{item.seuil} {item.unite}</td>
                    <td className="px-4 py-3.5 text-slate-500">{item.fournisseur}</td>
                    <td className="px-4 py-3.5 text-slate-600">{new Intl.NumberFormat('fr-CI').format(item.prixKg)} F</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        item.statut === 'rupture' ? 'badge-danger' :
                        item.statut === 'critique' ? 'badge-warning' :
                        item.statut === 'bas' ? 'badge-warning' : 'badge-success'
                      }`}>
                        {item.statut === 'rupture' ? 'Rupture' :
                         item.statut === 'critique' ? 'Critique' :
                         item.statut === 'bas' ? 'Bas' : 'Normal'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-700 mb-4">Consommation par lot (kg/mois)</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={feedConsumptionData} layout="vertical" margin={{ left: 0, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="lot" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} width={45} />
                    <Tooltip formatter={(v) => [`${v} kg`, 'Consommation']} />
                    <Bar dataKey="consommation" fill="#3d8b3d" radius={[0, 6, 6, 0]} maxBarSize={22} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h4 className="font-semibold text-slate-700 mb-4">Indice de Consommation (IC) par lot</h4>
                <div className="space-y-3">
                  {feedConsumptionData.map(item => (
                    <div key={item.lot} className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-600 w-12">{item.lot}</span>
                      <div className="flex-1 bg-slate-100 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${item.ic <= 1.8 ? 'bg-green-500' : item.ic <= 2.0 ? 'bg-amber-500' : 'bg-red-500'}`}
                          style={{ width: `${(item.ic / 3) * 100}%` }}
                        />
                      </div>
                      <span className={`text-xs font-bold w-8 text-right ${
                        item.ic <= 1.8 ? 'text-green-600' : item.ic <= 2.0 ? 'text-amber-600' : 'text-red-500'
                      }`}>{item.ic}</span>
                    </div>
                  ))}
                </div>
                <p className="text-slate-400 text-xs mt-4">
                  IC optimal: &lt; 1.8 (Bon) — 1.8-2.1 (Moyen) — &gt; 2.1 (Mauvais)
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
