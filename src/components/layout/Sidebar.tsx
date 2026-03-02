import { useState } from 'react';
import {
  LayoutDashboard, Bird, Syringe, Wheat, Egg,
  ShoppingCart, Receipt, Users, BarChart2, Settings,
  ChevronLeft, ChevronRight, X,
} from 'lucide-react';

export type PageId =
  | 'dashboard' | 'animaux' | 'sante' | 'alimentation' | 'reproduction'
  | 'ventes' | 'depenses' | 'employes' | 'rapports' | 'administration';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  badge?: number;
}

const NAV: NavItem[] = [
  { id: 'dashboard',      label: 'Tableau de bord',   icon: LayoutDashboard },
  { id: 'animaux',        label: 'Animaux & Lots',     icon: Bird },
  { id: 'sante',          label: 'Santé & Vaccins',    icon: Syringe,      badge: 2 },
  { id: 'alimentation',   label: 'Alimentation',       icon: Wheat,        badge: 1 },
  { id: 'reproduction',   label: 'Reproduction',       icon: Egg },
  { id: 'ventes',         label: 'Ventes',             icon: ShoppingCart },
  { id: 'depenses',       label: 'Dépenses',           icon: Receipt },
  { id: 'employes',       label: 'Employés',           icon: Users },
  { id: 'rapports',       label: 'Rapports',           icon: BarChart2 },
  { id: 'administration', label: 'Administration',     icon: Settings },
];

interface SidebarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({
  currentPage, onNavigate, collapsed, onToggle, mobileOpen, onMobileClose,
}: SidebarProps) {
  const [hovered, setHovered] = useState<PageId | null>(null);
  const W = collapsed ? 64 : 240;

  const handleNav = (id: PageId) => { onNavigate(id); onMobileClose(); };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.45)' }}
          onClick={onMobileClose}
        />
      )}

      <aside
        style={{
          position: 'fixed',
          top: 0, left: 0, bottom: 0,
          width: W,
          background: 'linear-gradient(180deg, #1a3c20 0%, #112610 100%)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          transition: 'width 0.25s ease',
          boxShadow: '2px 0 12px rgba(0,0,0,0.18)',
          overflow: 'hidden',
        }}
        className={!mobileOpen ? '-translate-x-full lg:translate-x-0' : ''}
      >
        {/* Logo */}
        <div style={{
          height: 56,
          display: 'flex',
          alignItems: 'center',
          padding: '0 12px',
          justifyContent: collapsed ? 'center' : 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <div style={{
              width: 32, height: 32,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #d4a843, #b8860b)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            }}>
              <span style={{ color: 'white', fontSize: 12, fontWeight: 800, letterSpacing: '-0.5px' }}>IV</span>
            </div>
            {!collapsed && (
              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                <div style={{ color: 'white', fontSize: 13, fontWeight: 700, letterSpacing: 0.3, lineHeight: 1.2 }}>
                  IVOIRNET
                </div>
                <div style={{ color: '#d4a843', fontSize: 10, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
                  Volaille
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
            <button
              onClick={onMobileClose}
              className="lg:hidden"
              style={{
                background: 'rgba(255,255,255,0.08)', border: 'none',
                borderRadius: 6, padding: '4px 6px',
                cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
                display: 'flex', alignItems: 'center',
              }}
            >
              <X size={15} />
            </button>
            <button
              onClick={onToggle}
              className="hidden lg:flex"
              style={{
                background: 'rgba(255,255,255,0.06)', border: 'none',
                borderRadius: 6, padding: '4px 6px',
                cursor: 'pointer', color: 'rgba(255,255,255,0.5)',
                alignItems: 'center',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
            >
              {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
            </button>
          </div>
        </div>

        {/* Section label */}
        {!collapsed && (
          <div style={{
            padding: '14px 14px 4px',
            fontSize: 10, fontWeight: 700,
            letterSpacing: 1.2, textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.28)',
            flexShrink: 0,
          }}>
            Navigation
          </div>
        )}

        {/* Nav items */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '6px 8px 8px' }}>
          {NAV.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            const isHov = hovered === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                onMouseEnter={() => setHovered(item.id)}
                onMouseLeave={() => setHovered(null)}
                title={collapsed ? item.label : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: collapsed ? 0 : 10,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  width: '100%',
                  padding: collapsed ? '9px 0' : '8px 10px',
                  borderRadius: 7,
                  marginBottom: 2,
                  cursor: 'pointer',
                  background: isActive
                    ? 'rgba(255,255,255,0.13)'
                    : isHov ? 'rgba(255,255,255,0.06)' : 'transparent',
                  border: 'none',
                  borderLeft: isActive ? '2px solid #d4a843' : '2px solid transparent',
                  color: isActive ? 'white' : 'rgba(255,255,255,0.58)',
                  transition: 'all 0.15s ease',
                  position: 'relative',
                }}
              >
                <Icon size={15} />
                {!collapsed && (
                  <>
                    <span style={{
                      flex: 1, textAlign: 'left',
                      fontSize: 13, fontWeight: isActive ? 600 : 500,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {item.label}
                    </span>
                    {item.badge !== undefined && (
                      <span style={{
                        background: '#d4a843', color: 'white',
                        fontSize: 10, fontWeight: 700,
                        padding: '1px 6px', borderRadius: 9999,
                        minWidth: 18, textAlign: 'center',
                        lineHeight: 1.4,
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
                {collapsed && item.badge !== undefined && (
                  <span style={{
                    position: 'absolute', top: 5, right: 8,
                    width: 6, height: 6,
                    background: '#d4a843', borderRadius: '50%',
                    border: '1.5px solid #1a3c20',
                  }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* User footer */}
        {!collapsed && (
          <div style={{
            padding: '10px 12px',
            borderTop: '1px solid rgba(255,255,255,0.07)',
            flexShrink: 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: 'linear-gradient(135deg, #5fa35f, #2d6b2d)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <span style={{ color: 'white', fontSize: 10, fontWeight: 700 }}>MG</span>
              </div>
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <div style={{ color: 'white', fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  MOMBO G. Oulaï
                </div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10 }}>
                  Co-Admin
                </div>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
