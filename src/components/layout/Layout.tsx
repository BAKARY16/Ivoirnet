import { useState, useEffect } from 'react';
import Sidebar, { type PageId } from './Sidebar';
import Navbar from './Navbar';

export type { PageId };

const PAGE_TITLES: Record<PageId, string> = {
  dashboard:      'Tableau de bord',
  animaux:        'Animaux & Lots',
  sante:          'Santé & Vaccinations',
  alimentation:   "Gestion de l'Alimentation",
  reproduction:   'Reproduction & Œufs',
  ventes:         'Ventes & Clients',
  depenses:       'Dépenses',
  employes:       'Gestion des Employés',
  rapports:       'Rapports & Exports',
  administration: 'Administration',
};

const SIDEBAR_FULL      = 240;
const SIDEBAR_COLLAPSED = 64;

interface LayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  children: React.ReactNode;
}

export default function Layout({ currentPage, onNavigate, children }: LayoutProps) {
  const [collapsed,      setCollapsed]      = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [isMobile,       setIsMobile]       = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // On mobile, sidebar is overlay (doesn't shift content)
  // On desktop, sidebar is fixed and content has paddingLeft
  const sidebarWidth = isMobile ? 0 : collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_FULL;

  return (
    <div style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      {/* Sidebar: always fixed, shifts content via paddingLeft on wrapper */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={onNavigate}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main area — paddingLeft compensates for fixed sidebar */}
      <div
        style={{
          paddingLeft: sidebarWidth,
          transition: 'padding-left 0.25s ease',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Navbar
          pageTitle={PAGE_TITLES[currentPage]}
          onMobileMenuOpen={() => setMobileOpen(true)}
        />

        <main style={{
          flex: 1,
          padding: '20px 24px',
          maxWidth: '100%',
          overflowX: 'hidden',
        }}>
          {children}
        </main>

        <footer style={{
          padding: '12px 24px',
          background: 'white',
          borderTop: '1px solid #e8ecf0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 11,
          color: '#9ca3af',
          flexShrink: 0,
        }}>
          <span>IVOIRNET VOLAILLE · Oumé, Région du Gôh, Côte d'Ivoire</span>
          <span>v2.0.0 · {new Date().getFullYear()}</span>
        </footer>
      </div>
    </div>
  );
}
