import { useState } from 'react';
import { Bell, Search, Menu, LogOut, User, Settings, ChevronDown, RotateCcw } from 'lucide-react';
import { alertesData } from '../../data/mockData';

interface NavbarProps {
  pageTitle: string;
  pageSubtitle?: string;
  onMobileMenuOpen: () => void;
}

export default function Navbar({ pageTitle, onMobileMenuOpen }: NavbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const urgentCount = alertesData.filter(a => a.type === 'danger' || a.type === 'warning').length;

  const close = () => { setNotifOpen(false); setUserOpen(false); };

  return (
    <header style={{
      height: 56,
      background: 'white',
      borderBottom: '1px solid #e8ecf0',
      display: 'flex',
      alignItems: 'center',
      padding: '0 20px',
      gap: 12,
      position: 'sticky',
      top: 0,
      zIndex: 30,
      flexShrink: 0,
    }}>
      {/* Mobile Hamburger */}
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden"
        style={{
          background: 'none', border: 'none',
          cursor: 'pointer', padding: 6,
          borderRadius: 8, color: '#64748b',
          display: 'flex', alignItems: 'center',
        }}
      >
        <Menu size={18} />
      </button>

      {/* Page title */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h1 style={{
          margin: 0,
          fontSize: 15,
          fontWeight: 600,
          color: '#111827',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {pageTitle}
        </h1>
        <p style={{ margin: 0, fontSize: 11, color: '#9ca3af' }}>
          {new Date().toLocaleDateString('fr-FR', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
          })}
        </p>
      </div>

      {/* Search */}
      <div className="hidden md:flex" style={{ position: 'relative', width: 200 }}>
        <Search size={13} style={{
          position: 'absolute', left: 10, top: '50%',
          transform: 'translateY(-50%)', color: '#9ca3af',
          pointerEvents: 'none',
        }} />
        <input
          type="text"
          placeholder="Rechercher..."
          style={{
            width: '100%',
            padding: '6px 10px 6px 30px',
            fontSize: 12,
            border: '1px solid #e5e7eb',
            borderRadius: 8,
            outline: 'none',
            background: '#f9fafb',
            color: '#374151',
            transition: 'border-color 0.15s',
          }}
          onFocus={e => { e.target.style.borderColor = '#3d8b3d'; e.target.style.background = 'white'; }}
          onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.background = '#f9fafb'; }}
        />
      </div>

      {/* Refresh */}
      <button
        style={{
          background: 'none', border: 'none',
          cursor: 'pointer', padding: 7,
          borderRadius: 8, color: '#6b7280',
          display: 'flex', alignItems: 'center',
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = '#f3f4f6')}
        onMouseLeave={e => (e.currentTarget.style.background = 'none')}
        title="Actualiser"
      >
        <RotateCcw size={15} />
      </button>

      {/* Notifications */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
          style={{
            position: 'relative',
            background: 'none', border: 'none',
            cursor: 'pointer', padding: 7,
            borderRadius: 8, color: '#6b7280',
            display: 'flex', alignItems: 'center',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#f3f4f6')}
          onMouseLeave={e => (e.currentTarget.style.background = 'none')}
        >
          <Bell size={16} />
          {urgentCount > 0 && (
            <span style={{
              position: 'absolute', top: 4, right: 4,
              width: 16, height: 16,
              background: '#ef4444', color: 'white',
              fontSize: 9, fontWeight: 700,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid white',
            }}>
              {urgentCount}
            </span>
          )}
        </button>

        {notifOpen && (
          <>
            <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={close} />
            <div className="anim-scale-in" style={{
              position: 'absolute', right: 0, top: 'calc(100% + 8px)',
              width: 320, background: 'white',
              border: '1px solid #e8ecf0',
              borderRadius: 12,
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              zIndex: 50, overflow: 'hidden',
            }}>
              <div style={{
                padding: '12px 16px',
                borderBottom: '1px solid #f3f4f6',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>Notifications</span>
                <span style={{
                  background: '#fee2e2', color: '#dc2626',
                  fontSize: 10, fontWeight: 700,
                  padding: '2px 7px', borderRadius: 9999,
                }}>
                  {urgentCount} urgent{urgentCount > 1 ? 'es' : 'e'}
                </span>
              </div>
              <div style={{ maxHeight: 280, overflowY: 'auto' }}>
                {alertesData.map(a => (
                  <div key={a.id} style={{
                    padding: '10px 16px',
                    borderBottom: '1px solid #f9fafb',
                    display: 'flex', gap: 10,
                    cursor: 'pointer',
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <div style={{
                      width: 8, height: 8,
                      borderRadius: '50%', flexShrink: 0, marginTop: 4,
                      background: a.type === 'danger' ? '#ef4444' : a.type === 'warning' ? '#f59e0b' : a.type === 'success' ? '#22c55e' : '#3b82f6',
                    }} />
                    <div style={{ minWidth: 0 }}>
                      <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#1f2937', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {a.titre}
                      </p>
                      <p style={{ margin: '2px 0 0', fontSize: 11, color: '#6b7280', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {a.message}
                      </p>
                      <p style={{ margin: '3px 0 0', fontSize: 10, color: '#9ca3af' }}>{a.temps}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 24, background: '#e5e7eb' }} />

      {/* User */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'none', border: 'none',
            cursor: 'pointer', padding: '5px 8px',
            borderRadius: 8,
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = '#f3f4f6')}
          onMouseLeave={e => (e.currentTarget.style.background = 'none')}
        >
          <div style={{
            width: 28, height: 28,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #5fa35f, #2d6b2d)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <span style={{ color: 'white', fontSize: 10, fontWeight: 700 }}>MG</span>
          </div>
          <span className="hidden sm:block" style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>
            MOMBO G.
          </span>
          <ChevronDown size={13} style={{ color: '#9ca3af', transition: 'transform 0.2s', transform: userOpen ? 'rotate(180deg)' : 'none' }} />
        </button>

        {userOpen && (
          <>
            <div style={{ position: 'fixed', inset: 0, zIndex: 40 }} onClick={close} />
            <div className="anim-scale-in" style={{
              position: 'absolute', right: 0, top: 'calc(100% + 8px)',
              width: 220, background: 'white',
              border: '1px solid #e8ecf0',
              borderRadius: 12,
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              zIndex: 50, overflow: 'hidden',
            }}>
              <div style={{ padding: '12px 14px', borderBottom: '1px solid #f3f4f6' }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#111827' }}>MOMBO Gautier Oulaï</p>
                <p style={{ margin: '2px 0 0', fontSize: 11, color: '#6b7280' }}>Co-Administrateur</p>
              </div>
              <div style={{ padding: '6px' }}>
                {[
                  { icon: User, label: 'Mon profil', color: '' },
                  { icon: Settings, label: 'Paramètres', color: '' },
                ].map(item => (
                  <button key={item.label} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    width: '100%', padding: '8px 10px',
                    background: 'none', border: 'none',
                    borderRadius: 7, cursor: 'pointer',
                    fontSize: 13, color: '#374151',
                    transition: 'background 0.1s',
                    textAlign: 'left',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                  >
                    <item.icon size={14} style={{ color: '#9ca3af' }} />
                    {item.label}
                  </button>
                ))}
                <hr style={{ margin: '4px 0', border: 'none', borderTop: '1px solid #f3f4f6' }} />
                <button style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  width: '100%', padding: '8px 10px',
                  background: 'none', border: 'none',
                  borderRadius: 7, cursor: 'pointer',
                  fontSize: 13, color: '#dc2626',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#fef2f2')}
                onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                >
                  <LogOut size={14} />
                  Se déconnecter
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
