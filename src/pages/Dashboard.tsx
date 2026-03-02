import {
  Bird, Wallet, Skull, Egg, Wheat, ShoppingCart,
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle,
  Info, ArrowRight, Clock, Activity,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import {
  kpiData, alertesData, activiteRecenteData,
  revenueChartData, mortalityChartData, oeufsMensuels,
  feedConsumptionData, formatMontant, formatNombre,
} from '../data/mockData';

// ─── Styles constants ─────────────────────────────────────────────────────────
const S = {
  card: {
    background: 'white',
    border: '1px solid #e8ecf0',
    borderRadius: 12,
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  } as React.CSSProperties,
  label: { margin: 0, fontSize: 11, color: '#6b7280', fontWeight: 500 } as React.CSSProperties,
  value: { margin: 0, fontWeight: 700, color: '#111827' } as React.CSSProperties,
  sectionTitle: { margin: 0, fontSize: 14, fontWeight: 600, color: '#111827' } as React.CSSProperties,
  sectionSub: { margin: '2px 0 0', fontSize: 11, color: '#9ca3af' } as React.CSSProperties,
};

// ─── Custom chart tooltip ─────────────────────────────────────────────────────
function ChartTip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'white', border: '1px solid #e8ecf0', borderRadius: 8, padding: '8px 12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: 12 }}>
      <p style={{ margin: '0 0 4px', fontWeight: 600, color: '#374151' }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
          <span style={{ color: '#6b7280' }}>{p.name}:</span>
          <span style={{ fontWeight: 600, color: '#111827' }}>
            {p.value > 10000 ? formatMontant(p.value) : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────
interface KpiCardProps {
  label: string;
  value: string;
  evolution: number;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  iconBg: string;
  iconColor: string;
  delay?: number;
}

function KpiCard({ label, value, evolution, icon: Icon, iconBg, iconColor, delay = 0 }: KpiCardProps) {
  const up = evolution > 0;
  const neutral = evolution === 0;
  return (
    <div
      className="anim-fade-up card-interactive"
      style={{ padding: 16, animationDelay: `${delay}ms` }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8,
          background: iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={16} color={iconColor} />
        </div>
        {!neutral && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 3,
            padding: '3px 7px', borderRadius: 9999,
            fontSize: 11, fontWeight: 600,
            background: up ? '#f0fdf4' : '#fef2f2',
            color: up ? '#15803d' : '#dc2626',
          }}>
            {up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {up ? '+' : ''}{evolution}%
          </span>
        )}
      </div>
      <p style={{ ...S.value, fontSize: 22, lineHeight: 1, marginBottom: 4 }}>{value}</p>
      <p style={S.label}>{label}</p>
    </div>
  );
}

// ─── Alert item ───────────────────────────────────────────────────────────────
function AlertRow({ a }: { a: typeof alertesData[0] }) {
  const cfg: Record<string, { bg: string; border: string; dot: string; text: string }> = {
    danger:  { bg: '#fef2f2', border: '#fecaca', dot: '#ef4444', text: '#dc2626' },
    warning: { bg: '#fffbeb', border: '#fde68a', dot: '#f59e0b', text: '#b45309' },
    success: { bg: '#f0fdf4', border: '#bbf7d0', dot: '#22c55e', text: '#15803d' },
    info:    { bg: '#eff6ff', border: '#bfdbfe', dot: '#3b82f6', text: '#1d4ed8' },
  };
  const c = cfg[a.type] ?? cfg.info;
  const icons: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
    danger: AlertTriangle, warning: AlertTriangle, success: CheckCircle, info: Info,
  };
  const Icon = icons[a.type] ?? Info;

  return (
    <div style={{
      display: 'flex', gap: 10, padding: '10px 12px',
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: 8, marginBottom: 8,
    }}>
      <div style={{ flexShrink: 0, marginTop: 1 }}>
        <Icon size={14} color={c.text} />
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: c.text }}>{a.titre}</p>
        <p style={{ margin: '2px 0 0', fontSize: 11, color: '#6b7280', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
          {a.message}
        </p>
        <p style={{ margin: '4px 0 0', fontSize: 10, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Clock size={9} /> {a.temps}
        </p>
      </div>
    </div>
  );
}

// ─── Activity row ─────────────────────────────────────────────────────────────
const ACT_COLORS: Record<string, string> = {
  vente: '#22c55e', sante: '#3b82f6', depense: '#ef4444',
  mortalite: '#94a3b8', reproduction: '#a855f7',
};
const ACT_BG: Record<string, string> = {
  vente: '#f0fdf4', sante: '#eff6ff', depense: '#fef2f2',
  mortalite: '#f8fafc', reproduction: '#faf5ff',
};

function ActivityRow({ item }: { item: typeof activiteRecenteData[0] }) {
  const dot = ACT_COLORS[item.type] ?? '#94a3b8';
  const bg = ACT_BG[item.type] ?? '#f9fafb';
  return (
    <div style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: '1px solid #f3f4f6' }}>
      <div style={{
        width: 7, height: 7, borderRadius: '50%',
        background: dot, marginTop: 5, flexShrink: 0,
      }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
          <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#1f2937', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {item.action}
          </p>
          <span style={{ fontSize: 10, color: '#9ca3af', flexShrink: 0 }}>{item.temps}</span>
        </div>
        <p style={{ margin: '2px 0 0', fontSize: 11, color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {item.detail}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
          <span style={{ background: bg, color: dot, fontSize: 10, fontWeight: 600, padding: '1px 7px', borderRadius: 9999 }}>
            {item.user}
          </span>
          {item.montant && (
            <span style={{ fontSize: 11, fontWeight: 700, color: '#15803d' }}>{item.montant}</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Section header ───────────────────────────────────────────────────────────
function SectionHeader({ title, sub, action }: { title: string; sub?: string; action?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 }}>
      <div>
        <p style={S.sectionTitle}>{title}</p>
        {sub && <p style={S.sectionSub}>{sub}</p>}
      </div>
      {action && (
        <button style={{
          display: 'flex', alignItems: 'center', gap: 4,
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 12, color: '#3d8b3d', fontWeight: 500, padding: 0,
        }}>
          {action} <ArrowRight size={12} />
        </button>
      )}
    </div>
  );
}

// ─── PIE COLORS ───────────────────────────────────────────────────────────────
const PIE_COLORS = ['#3d8b3d', '#5fa35f', '#d4a843', '#c9973a', '#8fc38f'];

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <div className="anim-fade-up" style={{
        borderRadius: 12,
        background: 'linear-gradient(135deg, #1a3c20 0%, #2d6b2d 100%)',
        padding: '20px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', right: -30, top: -30,
          width: 140, height: 140, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', right: 60, bottom: -40,
          width: 100, height: 100, borderRadius: '50%',
          background: 'rgba(212,168,67,0.12)',
          pointerEvents: 'none',
        }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: 'white' }}>
              Bonjour, MOMBO Gautier 👋
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
              {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              {' · '}Ferme avicole d'Oumé
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { label: 'Lots actifs', val: '5' },
              { label: 'Alertes', val: '4', accent: true },
            ].map(chip => (
              <div key={chip.label} style={{
                padding: '8px 14px', borderRadius: 8, textAlign: 'center',
                background: chip.accent ? 'rgba(212,168,67,0.25)' : 'rgba(255,255,255,0.1)',
                border: chip.accent ? '1px solid rgba(212,168,67,0.4)' : '1px solid rgba(255,255,255,0.12)',
              }}>
                <p style={{ margin: 0, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{chip.label}</p>
                <p style={{ margin: '2px 0 0', fontSize: 20, fontWeight: 700, color: chip.accent ? '#d4a843' : 'white', lineHeight: 1 }}>{chip.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── KPI Grid ───────────────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
        <KpiCard label={kpiData.animauxVivants.label}  value={formatNombre(kpiData.animauxVivants.value)}
          evolution={kpiData.animauxVivants.evolution}  icon={Bird}         iconBg="#f0fdf4" iconColor="#15803d" delay={0} />
        <KpiCard label={kpiData.revenuesMensuel.label} value={formatNombre(kpiData.revenuesMensuel.value) + ' F'}
          evolution={kpiData.revenuesMensuel.evolution} icon={Wallet}       iconBg="#fffbeb" iconColor="#b45309" delay={50} />
        <KpiCard label={kpiData.mortaliteMois.label}   value={String(kpiData.mortaliteMois.value)}
          evolution={kpiData.mortaliteMois.evolution}   icon={Skull}        iconBg="#fef2f2" iconColor="#dc2626" delay={100} />
        <KpiCard label={kpiData.oeufsProduits.label}   value={formatNombre(kpiData.oeufsProduits.value)}
          evolution={kpiData.oeufsProduits.evolution}   icon={Egg}          iconBg="#faf5ff" iconColor="#7c3aed" delay={150} />
        <KpiCard label={kpiData.stockAliments.label}   value={kpiData.stockAliments.value + ' kg'}
          evolution={kpiData.stockAliments.evolution}   icon={Wheat}        iconBg="#fff7ed" iconColor="#c2410c" delay={200} />
        <KpiCard label={kpiData.ventesMois.label}      value={String(kpiData.ventesMois.value)}
          evolution={kpiData.ventesMois.evolution}       icon={ShoppingCart} iconBg="#eff6ff" iconColor="#1d4ed8" delay={250} />
      </div>

      {/* ── Charts row 1 ───────────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }} className="xl:grid-cols-[2fr_1fr] grid-cols-1">
        {/* Revenue chart */}
        <div className="anim-fade-up delay-2" style={{ ...S.card, padding: 20 }}>
          <SectionHeader title="Revenus vs Dépenses" sub="6 derniers mois" />
          <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
            {[{ color: '#3d8b3d', label: 'Revenus' }, { color: '#d4a843', label: 'Dépenses' }].map(i => (
              <div key={i.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: i.color }} />
                <span style={{ fontSize: 11, color: '#6b7280' }}>{i.label}</span>
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueChartData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
              <defs>
                <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3d8b3d" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#3d8b3d" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gDep" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d4a843" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#d4a843" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="2 4" stroke="#f1f5f9" />
              <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false}
                tickFormatter={v => `${(v / 1e6).toFixed(1)}M`} />
              <Tooltip content={<ChartTip />} />
              <Area type="monotone" dataKey="revenus"  name="Revenus"  stroke="#3d8b3d" strokeWidth={2} fill="url(#gRev)" dot={false} activeDot={{ r: 4, strokeWidth: 0, fill: '#3d8b3d' }} />
              <Area type="monotone" dataKey="depenses" name="Dépenses" stroke="#d4a843" strokeWidth={2} fill="url(#gDep)" dot={false} activeDot={{ r: 4, strokeWidth: 0, fill: '#d4a843' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Mortality chart */}
        <div className="anim-fade-up delay-3" style={{ ...S.card, padding: 20 }}>
          <SectionHeader title="Mortalité" sub="Par semaine (têtes)" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mortalityChartData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="semaine" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip />} />
              <Bar dataKey="mortalites" name="Mortalités" fill="#f87171" radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Charts row 2 ───────────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="grid-cols-1 md:grid-cols-3">
        {/* Feed */}
        <div className="anim-fade-up delay-2" style={{ ...S.card, padding: 20 }}>
          <SectionHeader title="Aliments / Lot" sub="Consommation (kg)" />
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={feedConsumptionData} layout="vertical" margin={{ top: 0, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="lot" tick={{ fontSize: 11, fill: '#4b5563' }} axisLine={false} tickLine={false} width={42} />
              <Tooltip content={<ChartTip />} />
              <Bar dataKey="consommation" name="Kg" fill="#3d8b3d" radius={[0, 4, 4, 0]} maxBarSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Eggs */}
        <div className="anim-fade-up delay-3" style={{ ...S.card, padding: 20 }}>
          <SectionHeader title="Production Œufs" sub="5 derniers mois" />
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={oeufsMensuels} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="#f1f5f9" />
              <XAxis dataKey="mois" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip />} />
              <Line type="monotone" dataKey="oeufs" name="Œufs" stroke="#a855f7" strokeWidth={2.5}
                dot={{ r: 3, fill: '#a855f7', strokeWidth: 0 }} activeDot={{ r: 5, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Lot Pie */}
        <div className="anim-fade-up delay-4" style={{ ...S.card, padding: 20 }}>
          <SectionHeader title="Répartition Lots" sub="Effectifs actuels" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ResponsiveContainer width={100} height={130}>
              <PieChart>
                <Pie data={[
                  { name: 'Lot A', value: 287 }, { name: 'Lot B', value: 245 },
                  { name: 'Lot C', value: 188 }, { name: 'Lot D', value: 127 }, { name: 'Lot E', value: 78 },
                ]} cx={45} cy={60} innerRadius={30} outerRadius={48} paddingAngle={3} dataKey="value">
                  {PIE_COLORS.map((c, i) => <Cell key={i} fill={c} />)}
                </Pie>
                <Tooltip content={<ChartTip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {[
                { lot: 'Lot A', v: 287, c: '#3d8b3d' }, { lot: 'Lot B', v: 245, c: '#5fa35f' },
                { lot: 'Lot C', v: 188, c: '#d4a843' }, { lot: 'Lot D', v: 127, c: '#c9973a' },
                { lot: 'Lot E', v: 78,  c: '#8fc38f' },
              ].map(item => (
                <div key={item.lot} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.c, flexShrink: 0 }} />
                    <span style={{ fontSize: 11, color: '#6b7280' }}>{item.lot}</span>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#374151' }}>{item.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Alerts + Activity ──────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="grid-cols-1 lg:grid-cols-2">
        {/* Alerts */}
        <div className="anim-fade-up delay-3" style={{ ...S.card, padding: 20 }}>
          <SectionHeader title="Alertes & Rappels" sub="À traiter en priorité" action="Tout voir" />
          {alertesData.map(a => <AlertRow key={a.id} a={a} />)}
        </div>

        {/* Activity */}
        <div className="anim-fade-up delay-4" style={{ ...S.card, padding: 20 }}>
          <SectionHeader title="Activité du Jour" sub="Dernières opérations" action="Historique" />
          {activiteRecenteData.map(item => <ActivityRow key={item.id} item={item} />)}

          {/* Quick stats footer */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8, marginTop: 14, paddingTop: 14, borderTop: '1px solid #f3f4f6',
          }}>
            {[
              { label: 'FCFA collectés', value: '2.45M', color: '#15803d' },
              { label: 'Lots vaccinés',  value: '3/5',   color: '#1d4ed8' },
              { label: 'IC moyen',       value: '1.82',  color: '#b45309' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: s.color }}>{s.value}</p>
                <p style={{ margin: '2px 0 0', fontSize: 10, color: '#9ca3af' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recent Sales Table ─────────────────────────────────────────────── */}
      <div className="anim-fade-up delay-4" style={{ ...S.card, padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <p style={S.sectionTitle}>Dernières Ventes</p>
            <p style={S.sectionSub}>5 transactions récentes</p>
          </div>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: '#3d8b3d', color: 'white',
            border: 'none', borderRadius: 7, padding: '6px 12px',
            fontSize: 12, fontWeight: 500, cursor: 'pointer',
          }}>
            <Activity size={12} /> Voir tout
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr>
                {['N° Facture', 'Client', 'Produit', 'Montant', 'Date', 'Statut'].map(h => (
                  <th key={h} style={{
                    padding: '8px 12px', textAlign: 'left',
                    fontSize: 10, fontWeight: 700, textTransform: 'uppercase',
                    letterSpacing: '0.05em', color: '#9ca3af',
                    borderBottom: '1px solid #f3f4f6',
                    whiteSpace: 'nowrap',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'F-2025-0145', client: 'KOUADIO Brou',     produit: 'Poulet vif',    montant: 105000, date: '2025-01-25', statut: 'paye' },
                { id: 'F-2025-0144', client: 'YAPI Thomas',      produit: 'Pintade vive',  montant: 125000, date: '2025-01-24', statut: 'paye' },
                { id: 'F-2025-0143', client: 'BAMBA Fatoumata',  produit: 'Poulet vif',    montant: 175000, date: '2025-01-23', statut: 'en_attente' },
                { id: 'F-2025-0142', client: 'OUATTARA Lacina',  produit: 'Œufs (plateau)',montant: 30000,  date: '2025-01-22', statut: 'paye' },
                { id: 'F-2025-0141', client: 'TRAORE Mamadou',   produit: 'Dindon vif',    montant: 60000,  date: '2025-01-20', statut: 'impaye' },
              ].map((v) => (
                <tr key={v.id} style={{ borderBottom: '1px solid #f9fafb' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 700, color: '#3d8b3d' }}>
                      {v.id}
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px', fontWeight: 500, color: '#1f2937' }}>{v.client}</td>
                  <td style={{ padding: '10px 12px', color: '#6b7280' }}>{v.produit}</td>
                  <td style={{ padding: '10px 12px', fontWeight: 600, color: '#1f2937' }}>{formatMontant(v.montant)}</td>
                  <td style={{ padding: '10px 12px', color: '#6b7280' }}>
                    {new Date(v.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <span className={`badge ${
                      v.statut === 'paye' ? 'badge-green' :
                      v.statut === 'en_attente' ? 'badge-amber' : 'badge-red'
                    }`}>
                      {v.statut === 'paye' ? 'Payé' : v.statut === 'en_attente' ? 'En attente' : 'Impayé'}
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
